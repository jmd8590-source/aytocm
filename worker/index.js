/**
 * Cloudflare Worker Backend API + Static Assets Handler
 * Bound to D1 database `aytocm-cumbres-db` (4f4b2810-be67-4699-ac11-649cfd0b2b0f).
 * Enforces strict server-side PBKDF2-SHA256 authentication and 3-tier RBAC:
 *   - citizen: Ciudadano (ver información, apoyar y crear incidencias/propuestas)
 *   - maintenance: Personal de mantenimiento (cambiar estado, notas y foto de arreglo)
 *   - admin: Corporación del Ayuntamiento (gestión completa, respuestas oficiales y roles)
 */

const ALLOWED_ROLES = ['citizen', 'admin'];
const ALLOWED_STATUSES = ['recibida', 'en_revision', 'asignada', 'en_proceso', 'resuelta', 'cerrada'];
const ALLOWED_SUG_STATUSES = ['recibida', 'en_estudio', 'aprobada', 'en_ejecucion', 'rechazada'];

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
  }
  return bytes;
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function hashPasswordPBKDF2(password, saltHex = null) {
  const enc = new TextEncoder();
  let saltBytes;
  if (saltHex) {
    saltBytes = hexToBytes(saltHex);
  } else {
    saltBytes = new Uint8Array(16);
    crypto.getRandomValues(saltBytes);
    saltHex = bytesToHex(saltBytes);
  }
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const derivedBits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  return `${saltHex}:${bytesToHex(new Uint8Array(derivedBits))}`;
}

async function verifyPasswordPBKDF2(password, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [saltHex, expectedHex] = stored.split(':');
  const computed = await hashPasswordPBKDF2(password, saltHex);
  const actualHex = computed.split(':')[1];
  if (actualHex.length !== expectedHex.length) return false;
  // Timing-safe byte comparison
  const a = hexToBytes(actualHex);
  const b = hexToBytes(expectedHex);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function sha256Hex(input) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return bytesToHex(new Uint8Array(digest));
}

function generateRandomToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

const ALLOWED_EXACT_ORIGINS = new Set([
  'https://aytocm.jmd8590.workers.dev',
  'https://aytocm-api.jmd8590.workers.dev'
]);

function corsHeaders(origin) {
  const allowed =
    origin &&
    (ALLOWED_EXACT_ORIGINS.has(origin) ||
      /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
  return {
    'Access-Control-Allow-Origin': allowed ? origin : 'https://aytocm.jmd8590.workers.dev',
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    Vary: 'Origin'
  };
}

function sanitizeStoredImage(img) {
  if (typeof img !== 'string') return null;
  const trimmed = img.trim();
  if (trimmed.length === 0 || trimmed.length > 520000) return null;
  if (/^\.\/img\/real\/[a-zA-Z0-9._-]+\.(webp|jpg|jpeg|png)$/.test(trimmed)) {
    return trimmed;
  }
  if (/^https:\/\/aytocm-api\.jmd8590\.workers\.dev\/api\/media\/[a-zA-Z0-9._-]+$/.test(trimmed)) {
    return trimmed;
  }
  if (/^\/api\/media\/[a-zA-Z0-9._-]+$/.test(trimmed)) {
    return `https://aytocm-api.jmd8590.workers.dev${trimmed}`;
  }
  if (/^data:image\/(webp|jpeg|jpg|png|gif);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return trimmed;
  }
  return null;
}

function base64ToUint8Array(b64) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function jsonResponse(data, status = 200, origin = '', extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders(origin),
      ...extraHeaders
    }
  });
}

async function getAuthenticatedUser(request, db) {
  let rawToken = null;
  const authHeader = request.headers.get('Authorization') || '';
  if (authHeader.startsWith('Bearer ')) {
    rawToken = authHeader.slice(7).trim();
  } else {
    const cookie = request.headers.get('Cookie') || '';
    const match = cookie.match(/(?:^|;\s*)cm_session=([a-f0-9]{64})/);
    if (match) rawToken = match[1];
  }
  if (!rawToken) return null;

  const tokenHash = await sha256Hex(rawToken);
  const nowIso = new Date().toISOString();
  const row = await db
    .prepare(
      `SELECT u.id, u.email, u.name, u.phone, u.role, u.department_id
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > ?`
    )
    .bind(tokenHash, nowIso)
    .first();

  if (!row) return null;
  return {
    uid: row.id,
    email: row.email,
    name: row.name,
    phone: row.phone,
    role: row.role,
    departmentId: row.department_id
  };
}

function mapIncidentRow(r) {
  return {
    id: r.id,
    trackingCode: r.tracking_code,
    municipalityId: 'mun-cumbresmayores',
    title: r.title,
    description: r.description,
    category: r.category,
    urgency: r.urgency,
    priorityScore: r.priority_score,
    status: r.status,
    assignedDepartmentId: r.assigned_department_id,
    citizenId: r.citizen_id,
    citizenName: r.citizen_name,
    address: r.address,
    lat: Number(r.lat),
    lng: Number(r.lng),
    adherentsCount: Number(r.adherents_count || 1),
    adherentUserIds: JSON.parse(r.adherent_user_ids || '[]'),
    images: JSON.parse(r.images || '[]'),
    resolutionImages: JSON.parse(r.resolution_images || '[]'),
    resolutionNotes: r.resolution_notes || '',
    history: JSON.parse(r.history || '[]'),
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    resolvedAt: r.resolved_at
  };
}

function mapSuggestionRow(r) {
  return {
    id: r.id,
    municipalityId: 'mun-cumbresmayores',
    title: r.title,
    description: r.description,
    category: r.category,
    authorId: r.author_id,
    authorName: r.author_name,
    votesCount: Number(r.votes_count || 0),
    voterUserIds: JSON.parse(r.voter_user_ids || '[]'),
    status: r.status,
    budgetEstimate: r.budget_estimate,
    officialResponse: r.official_response || '',
    convertedToProject: Boolean(r.converted_to_project),
    createdAt: r.created_at,
    updatedAt: r.updated_at
  };
}

function mapRentalRow(r) {
  return {
    id: r.id,
    ownerId: r.owner_id,
    ownerName: r.owner_name,
    title: r.title,
    zone: r.zone,
    priceLabel: r.price_label,
    capacity: Number(r.capacity || 4),
    bedrooms: Number(r.bedrooms || 2),
    contactPhone: r.contact_phone || '',
    contactEmail: r.contact_email || '',
    availabilityTag: r.availability_tag || 'Fiestas y puentes',
    availabilityStatus: r.availability_status === 'ocupada' ? 'ocupada' : 'disponible',
    verifiedByCouncil: Boolean(r.verified_by_council),
    reportsCount: Number(r.reports_count || 0),
    reportedBy: JSON.parse(r.reported_by || '[]'),
    description: r.description,
    images: JSON.parse(r.images || '[]'),
    createdAt: r.created_at,
    updatedAt: r.updated_at
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';

    if (!url.pathname.startsWith('/api/')) {
      if (env.ASSETS) {
        return env.ASSETS.fetch(request);
      }
      return new Response('Portal API Operational', { status: 200 });
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    const db = env.DB;
    const path = url.pathname;

    try {
      // Health check
      if (path === '/api/health' && request.method === 'GET') {
        return jsonResponse({ ok: true, service: 'cumbres-mayores-d1', mediaStore: env.MEDIA ? 'r2' : 'd1-media' }, 200, origin);
      }

      // Decoupled Media Upload (uses Cloudflare R2 `env.MEDIA` when bound, seamless D1 `media_objects` fallback otherwise)
      if (path === '/api/media/upload' && request.method === 'POST') {
        const user = await getAuthenticatedUser(request, db);
        if (!user) return jsonResponse({ error: 'Inicia sesión para subir fotografías.' }, 401, origin);

        const body = await request.json();
        const dataUrl = String(body.dataUrl || '').trim();
        const match = dataUrl.match(/^data:(image\/(?:webp|jpeg|jpg|png|gif));base64,([A-Za-z0-9+/=]+)$/);
        if (!match) {
          return jsonResponse({ error: 'Formato de imagen no válido (usa WebP, JPEG o PNG).' }, 400, origin);
        }
        const mimeType = match[1] === 'image/jpg' ? 'image/jpeg' : match[1];
        const b64Payload = match[2];
        if (b64Payload.length > 520000) {
          return jsonResponse({ error: 'La fotografía supera el límite de tamaño permitido.' }, 413, origin);
        }

        const ext = mimeType.split('/')[1] || 'webp';
        const mediaId = `med-${crypto.randomUUID()}.${ext}`;
        const bytes = base64ToUint8Array(b64Payload);

        if (env.MEDIA) {
          await env.MEDIA.put(mediaId, bytes, {
            httpMetadata: {
              contentType: mimeType,
              cacheControl: 'public, max-age=31536000, immutable'
            }
          });
        } else {
          await db
            .prepare(
              `INSERT INTO media_objects (id, owner_id, mime_type, data_b64, size_bytes, created_at)
               VALUES (?, ?, ?, ?, ?, ?)`
            )
            .bind(mediaId, user.uid, mimeType, b64Payload, bytes.byteLength, new Date().toISOString())
            .run();
        }

        return jsonResponse(
          {
            id: mediaId,
            url: `https://aytocm-api.jmd8590.workers.dev/api/media/${mediaId}`,
            storage: env.MEDIA ? 'r2' : 'd1-media'
          },
          201,
          origin
        );
      }

      // Public Cached Media Serve (`GET /api/media/:id`)
      const mediaMatch = path.match(/^\/api\/media\/([a-zA-Z0-9._-]+)$/);
      if (mediaMatch && request.method === 'GET') {
        const mediaId = mediaMatch[1];
        if (env.MEDIA) {
          const obj = await env.MEDIA.get(mediaId);
          if (obj) {
            return new Response(obj.body, {
              status: 200,
              headers: {
                'Content-Type': obj.httpMetadata?.contentType || 'image/webp',
                'Cache-Control': 'public, max-age=31536000, immutable',
                'X-Content-Type-Options': 'nosniff',
                ...corsHeaders(origin)
              }
            });
          }
        }
        const row = await db
          .prepare('SELECT mime_type, data_b64 FROM media_objects WHERE id = ?')
          .bind(mediaId)
          .first();
        if (!row) {
          return new Response('Not found', { status: 404 });
        }
        const bytes = base64ToUint8Array(row.data_b64);
        return new Response(bytes, {
          status: 200,
          headers: {
            'Content-Type': row.mime_type || 'image/webp',
            'Cache-Control': 'public, max-age=31536000, immutable',
            'X-Content-Type-Options': 'nosniff',
            ...corsHeaders(origin)
          }
        });
      }

      // Current session
      if (path === '/api/auth/me' && request.method === 'GET') {
        const user = await getAuthenticatedUser(request, db);
        return jsonResponse({ user }, 200, origin);
      }

      // Login
      if (path === '/api/auth/login' && request.method === 'POST') {
        const body = await request.json();
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        if (!email || !password) {
          return jsonResponse({ error: 'Introduce correo y contraseña.' }, 400, origin);
        }

        const row = await db
          .prepare('SELECT id, email, name, phone, password_hash, role, department_id FROM users WHERE email = ?')
          .bind(email)
          .first();

        if (!row || !(await verifyPasswordPBKDF2(password, row.password_hash))) {
          return jsonResponse({ error: 'Credenciales incorrectas.' }, 401, origin);
        }

        const rawToken = generateRandomToken();
        const tokenHash = await sha256Hex(rawToken);
        const now = new Date();
        const nowIso = now.toISOString();
        const expires = new Date(now.getTime() + 7 * 86400000).toISOString();

        // Prune expired sessions opportunistically
        await db.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(nowIso).run();

        await db
          .prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
          .bind(tokenHash, row.id, expires, nowIso)
          .run();

        const user = {
          uid: row.id,
          email: row.email,
          name: row.name,
          phone: row.phone,
          role: row.role,
          departmentId: row.department_id
        };

        return jsonResponse(
          { user, token: rawToken },
          200,
          origin,
          { 'Set-Cookie': `cm_session=${rawToken}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800` }
        );
      }

      // Register (Allows choosing between 'citizen' = Ciudadano/a and 'admin' = Personal de Ayuntamiento)
      if (path === '/api/auth/register' && request.method === 'POST') {
        const body = await request.json();
        const name = String(body.name || '').trim().slice(0, 120);
        const email = String(body.email || '').trim().toLowerCase().slice(0, 160);
        const phone = String(body.phone || '').trim().slice(0, 30);
        const password = String(body.password || '');
        const consent = Boolean(body.consentAccepted);
        const requestedRole = body.role === 'admin' ? 'admin' : 'citizen';

        if (name.length < 2 || !email.includes('@') || password.length < 6 || !consent) {
          return jsonResponse({ error: 'Revisa el nombre, correo, contraseña (mín. 6 caracteres) y aceptación de privacidad.' }, 400, origin);
        }

        const existing = await db.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
        if (existing) {
          return jsonResponse({ error: 'Ya existe una cuenta registrada con ese correo.' }, 409, origin);
        }

        const uid = `usr-${crypto.randomUUID()}`;
        const pwdHash = await hashPasswordPBKDF2(password);
        const nowIso = new Date().toISOString();

        await db
          .prepare(
            `INSERT INTO users (id, email, name, phone, password_hash, role, consent_accepted, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)`
          )
          .bind(uid, email, name, phone, pwdHash, requestedRole, nowIso, nowIso)
          .run();

        const rawToken = generateRandomToken();
        const tokenHash = await sha256Hex(rawToken);
        const expires = new Date(Date.now() + 7 * 86400000).toISOString();

        await db
          .prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
          .bind(tokenHash, uid, expires, nowIso)
          .run();

        const user = { uid, email, name, phone, role: requestedRole, departmentId: null };
        return jsonResponse(
          { user, token: rawToken },
          201,
          origin,
          { 'Set-Cookie': `cm_session=${rawToken}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800` }
        );
      }

      // Logout
      if (path === '/api/auth/logout' && request.method === 'POST') {
        const authHeader = request.headers.get('Authorization') || '';
        if (authHeader.startsWith('Bearer ')) {
          const th = await sha256Hex(authHeader.slice(7).trim());
          await db.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(th).run();
        }
        return jsonResponse(
          { ok: true },
          200,
          origin,
          { 'Set-Cookie': 'cm_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0' }
        );
      }

      // Update Authenticated User Profile (Name, Email, Personal Info / Phone)
      if (path === '/api/auth/profile' && request.method === 'PATCH') {
        const current = await getAuthenticatedUser(request, db);
        if (!current) {
          return jsonResponse({ error: 'Inicia sesión para modificar los datos de tu cuenta.' }, 401, origin);
        }

        const body = await request.json();
        const name = String(body.name ?? current.name ?? '').trim().slice(0, 120);
        const email = String(body.email ?? current.email ?? '').trim().toLowerCase().slice(0, 160);
        const phone = String(body.phone ?? current.phone ?? '').trim().slice(0, 35);

        if (name.length < 2) {
          return jsonResponse({ error: 'El nombre debe tener al menos 2 caracteres.' }, 400, origin);
        }
        if (!email.includes('@') || !email.includes('.')) {
          return jsonResponse({ error: 'Introduce un correo electrónico válido.' }, 400, origin);
        }

        if (email !== current.email.toLowerCase()) {
          const dup = await db
            .prepare('SELECT id FROM users WHERE email = ? AND id != ?')
            .bind(email, current.uid)
            .first();
          if (dup) {
            return jsonResponse({ error: 'Ese correo electrónico ya está siendo utilizado por otra cuenta.' }, 409, origin);
          }
        }

        const nowIso = new Date().toISOString();
        await db
          .prepare('UPDATE users SET name = ?, email = ?, phone = ?, updated_at = ? WHERE id = ?')
          .bind(name, email, phone, nowIso, current.uid)
          .run();

        // Keep displayed owner/citizen name coherent
        const firstName = name.split(' ')[0];
        await db.prepare('UPDATE incidents SET citizen_name = ? WHERE citizen_id = ?').bind(firstName, current.uid).run();
        await db.prepare('UPDATE rentals SET owner_name = ? WHERE owner_id = ?').bind(name, current.uid).run();

        const updatedUser = {
          uid: current.uid,
          email,
          name,
          phone,
          role: current.role,
          departmentId: current.departmentId || null
        };
        return jsonResponse({ user: updatedUser }, 200, origin);
      }

      // Change Authenticated User Password
      if (path === '/api/auth/password' && request.method === 'POST') {
        const current = await getAuthenticatedUser(request, db);
        if (!current) {
          return jsonResponse({ error: 'Inicia sesión para cambiar tu contraseña.' }, 401, origin);
        }

        const body = await request.json();
        const currentPassword = String(body.currentPassword || '');
        const newPassword = String(body.newPassword || '');

        if (!currentPassword || !newPassword) {
          return jsonResponse({ error: 'Introduce tu contraseña actual y la nueva contraseña.' }, 400, origin);
        }
        if (newPassword.length < 6) {
          return jsonResponse({ error: 'La nueva contraseña debe tener al menos 6 caracteres.' }, 400, origin);
        }

        const row = await db
          .prepare('SELECT password_hash FROM users WHERE id = ?')
          .bind(current.uid)
          .first();

        if (!row || !(await verifyPasswordPBKDF2(currentPassword, row.password_hash))) {
          return jsonResponse({ error: 'La contraseña actual introducida no es correcta.' }, 400, origin);
        }

        const newHash = await hashPasswordPBKDF2(newPassword);
        const nowIso = new Date().toISOString();
        await db
          .prepare('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?')
          .bind(newHash, nowIso, current.uid)
          .run();

        // Revoke other active sessions of this user for security while keeping current session alive
        const authHeader = request.headers.get('Authorization') || '';
        const currRaw = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
        if (currRaw) {
          const currHash = await sha256Hex(currRaw);
          await db
            .prepare('DELETE FROM sessions WHERE user_id = ? AND token_hash != ?')
            .bind(current.uid, currHash)
            .run();
        }

        return jsonResponse({ ok: true }, 200, origin);
      }

      // Public GET incidents
      if (path === '/api/incidents' && request.method === 'GET') {
        const { results } = await db.prepare('SELECT * FROM incidents ORDER BY created_at DESC LIMIT 200').all();
        return jsonResponse({ incidents: (results || []).map(mapIncidentRow) }, 200, origin);
      }

      // Authenticated POST incident (Any authenticated user: citizen, maintenance, admin)
      if (path === '/api/incidents' && request.method === 'POST') {
        const user = await getAuthenticatedUser(request, db);
        if (!user) return jsonResponse({ error: 'Inicia sesión para registrar una incidencia.' }, 401, origin);

        const body = await request.json();
        const title = String(body.title || '').trim().slice(0, 180);
        const description = String(body.description || '').trim().slice(0, 2000);
        const category = String(body.category || 'vias').slice(0, 60);
        const urgency = ['baja', 'media', 'alta', 'urgente'].includes(body.urgency) ? body.urgency : 'media';
        const address = String(body.address || 'Cumbres Mayores').trim().slice(0, 200);
        const lat = Number(body.lat || 38.0623);
        const lng = Number(body.lng || -6.6466);
        const images = (Array.isArray(body.images) ? body.images.slice(0, 3) : [])
          .map(sanitizeStoredImage)
          .filter(Boolean);

        if (title.length < 3 || description.length < 5) {
          return jsonResponse({ error: 'Título y descripción son obligatorios.' }, 400, origin);
        }

        const id = `inc-${crypto.randomUUID()}`;
        const year = new Date().getFullYear();
        const trackingCode = body.trackingCode || `CM-${year}-${String(crypto.getRandomValues(new Uint32Array(1))[0] % 90000 + 10000)}`;
        const nowIso = new Date().toISOString();
        const priorityScore = Number(body.priorityScore || 60);
        const deptId = String(body.assignedDepartmentId || 'dep-vias');
        const citizenFirst = user.name.split(' ')[0];
        const history = [{ status: 'recibida', timestamp: nowIso, comment: 'Incidencia comunicada desde el Portal del Ciudadano.' }];

        await db
          .prepare(
            `INSERT INTO incidents (id, tracking_code, title, description, category, urgency, priority_score, status, assigned_department_id, citizen_id, citizen_name, address, lat, lng, adherents_count, adherent_user_ids, images, resolution_images, resolution_notes, history, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, 'recibida', ?, ?, ?, ?, ?, ?, 1, ?, ?, '[]', '', ?, ?, ?)`
          )
          .bind(
            id,
            trackingCode,
            title,
            description,
            category,
            urgency,
            priorityScore,
            deptId,
            user.uid,
            citizenFirst,
            address,
            lat,
            lng,
            JSON.stringify([user.uid]),
            JSON.stringify(images),
            JSON.stringify(history),
            nowIso,
            nowIso
          )
          .run();

        const created = await db.prepare('SELECT * FROM incidents WHERE id = ?').bind(id).first();
        return jsonResponse({ incident: mapIncidentRow(created) }, 201, origin);
      }

      // Toggle +1 support on incident (Authenticated citizens, maintenance, admin)
      const supportMatch = path.match(/^\/api\/incidents\/([^/]+)\/support$/);
      if (supportMatch && request.method === 'POST') {
        const user = await getAuthenticatedUser(request, db);
        if (!user) return jsonResponse({ error: 'Inicia sesión para apoyar esta incidencia.' }, 401, origin);

        const incId = supportMatch[1];
        const row = await db.prepare('SELECT * FROM incidents WHERE id = ?').bind(incId).first();
        if (!row) return jsonResponse({ error: 'Incidencia no encontrada.' }, 404, origin);

        const list = JSON.parse(row.adherent_user_ids || '[]');
        const has = list.includes(user.uid);
        const nextList = has ? list.filter((u) => u !== user.uid) : [...list, user.uid];
        const nextCount = has ? Math.max((row.adherents_count || 1) - 1, 1) : (row.adherents_count || 0) + 1;
        const nowIso = new Date().toISOString();

        await db
          .prepare('UPDATE incidents SET adherent_user_ids = ?, adherents_count = ?, updated_at = ? WHERE id = ?')
          .bind(JSON.stringify(nextList), nextCount, nowIso, incId)
          .run();

        const updated = await db.prepare('SELECT * FROM incidents WHERE id = ?').bind(incId).first();
        return jsonResponse({ incident: mapIncidentRow(updated), joined: !has }, 200, origin);
      }

      // Change incident status — STRICTLY `admin` (Personal de Ayuntamiento) ONLY!
      const statusMatch = path.match(/^\/api\/incidents\/([^/]+)\/status$/);
      if (statusMatch && request.method === 'PATCH') {
        const user = await getAuthenticatedUser(request, db);
        if (!user || user.role !== 'admin') {
          return jsonResponse({ error: 'Solo el Personal de Ayuntamiento puede cambiar el estado de las incidencias.' }, 403, origin);
        }

        const incId = statusMatch[1];
        const row = await db.prepare('SELECT * FROM incidents WHERE id = ?').bind(incId).first();
        if (!row) return jsonResponse({ error: 'Incidencia no encontrada.' }, 404, origin);

        const body = await request.json();
        const newStatus = ALLOWED_STATUSES.includes(body.status) ? body.status : row.status;
        const notes = String(body.resolutionNotes ?? row.resolution_notes ?? '').trim().slice(0, 2000);
        const nowIso = new Date().toISOString();

        const resImages = JSON.parse(row.resolution_images || '[]');
        const safeResImg = sanitizeStoredImage(body.resolutionImage);
        if (safeResImg) {
          resImages.unshift(safeResImg);
        }

        const history = JSON.parse(row.history || '[]');
        history.push({
          status: newStatus,
          timestamp: nowIso,
          comment: notes || `Estado actualizado por ${user.name} (Personal de Ayuntamiento).`
        });

        const resolvedAt = newStatus === 'resuelta' ? nowIso : row.resolved_at;

        await db
          .prepare(
            `UPDATE incidents
             SET status = ?, resolution_notes = ?, resolution_images = ?, history = ?, updated_at = ?, resolved_at = ?
             WHERE id = ?`
          )
          .bind(newStatus, notes, JSON.stringify(resImages.slice(0, 4)), JSON.stringify(history.slice(-50)), nowIso, resolvedAt, incId)
          .run();

        await db
          .prepare(
            `INSERT INTO audit_logs (id, actor_uid, actor_name, actor_role, action, details, target_id, created_at)
             VALUES (?, ?, ?, ?, 'CAMBIO_ESTADO', ?, ?, ?)`
          )
          .bind(`aud-${crypto.randomUUID()}`, user.uid, user.name, user.role, `${row.tracking_code} → ${newStatus}`, incId, nowIso)
          .run();

        const updated = await db.prepare('SELECT * FROM incidents WHERE id = ?').bind(incId).first();
        return jsonResponse({ incident: mapIncidentRow(updated) }, 200, origin);
      }

      // Suggestions GET
      if (path === '/api/suggestions' && request.method === 'GET') {
        const { results } = await db.prepare('SELECT * FROM suggestions ORDER BY votes_count DESC, created_at DESC LIMIT 100').all();
        return jsonResponse({ suggestions: (results || []).map(mapSuggestionRow) }, 200, origin);
      }

      // Suggestions POST (Authenticated)
      if (path === '/api/suggestions' && request.method === 'POST') {
        const user = await getAuthenticatedUser(request, db);
        if (!user) return jsonResponse({ error: 'Inicia sesión para publicar una propuesta.' }, 401, origin);

        const body = await request.json();
        const title = String(body.title || '').trim().slice(0, 180);
        const description = String(body.description || '').trim().slice(0, 2000);
        const budgetEstimate = String(body.budgetEstimate || 'En valoración').trim().slice(0, 100);
        if (title.length < 3 || description.length < 5) {
          return jsonResponse({ error: 'Título y descripción obligatorios.' }, 400, origin);
        }

        const id = `sug-${crypto.randomUUID()}`;
        const nowIso = new Date().toISOString();
        await db
          .prepare(
            `INSERT INTO suggestions (id, title, description, category, author_id, author_name, votes_count, voter_user_ids, status, budget_estimate, official_response, converted_to_project, created_at, updated_at)
             VALUES (?, ?, ?, 'parques', ?, ?, 1, ?, 'recibida', ?, '', 0, ?, ?)`
          )
          .bind(id, title, description, user.uid, user.name.split(' ')[0], JSON.stringify([user.uid]), budgetEstimate, nowIso, nowIso)
          .run();

        const created = await db.prepare('SELECT * FROM suggestions WHERE id = ?').bind(id).first();
        return jsonResponse({ suggestion: mapSuggestionRow(created) }, 201, origin);
      }

      // Suggestions toggle vote
      const voteMatch = path.match(/^\/api\/suggestions\/([^/]+)\/vote$/);
      if (voteMatch && request.method === 'POST') {
        const user = await getAuthenticatedUser(request, db);
        if (!user) return jsonResponse({ error: 'Inicia sesión para votar.' }, 401, origin);

        const sugId = voteMatch[1];
        const row = await db.prepare('SELECT * FROM suggestions WHERE id = ?').bind(sugId).first();
        if (!row) return jsonResponse({ error: 'Propuesta no encontrada.' }, 404, origin);

        const list = JSON.parse(row.voter_user_ids || '[]');
        const has = list.includes(user.uid);
        const nextList = has ? list.filter((u) => u !== user.uid) : [...list, user.uid];
        const nextCount = has ? Math.max((row.votes_count || 1) - 1, 0) : (row.votes_count || 0) + 1;
        const nowIso = new Date().toISOString();

        await db
          .prepare('UPDATE suggestions SET voter_user_ids = ?, votes_count = ?, updated_at = ? WHERE id = ?')
          .bind(JSON.stringify(nextList), nextCount, nowIso, sugId)
          .run();

        const updated = await db.prepare('SELECT * FROM suggestions WHERE id = ?').bind(sugId).first();
        return jsonResponse({ suggestion: mapSuggestionRow(updated), voted: !has }, 200, origin);
      }

      // Official Corporation Response on Suggestion — STRICTLY `admin` ONLY!
      const respMatch = path.match(/^\/api\/suggestions\/([^/]+)\/respond$/);
      if (respMatch && request.method === 'PATCH') {
        const user = await getAuthenticatedUser(request, db);
        if (!user || user.role !== 'admin') {
          return jsonResponse({ error: 'Solo la Corporación del Ayuntamiento puede emitir respuestas oficiales.' }, 403, origin);
        }

        const sugId = respMatch[1];
        const body = await request.json();
        const officialResponse = String(body.officialResponse || '').trim().slice(0, 2000);
        const status = ALLOWED_SUG_STATUSES.includes(body.status) ? body.status : 'en_estudio';
        const converted = status === 'aprobada' || status === 'en_ejecucion' ? 1 : 0;
        const nowIso = new Date().toISOString();

        await db
          .prepare('UPDATE suggestions SET official_response = ?, status = ?, converted_to_project = ?, updated_at = ? WHERE id = ?')
          .bind(officialResponse, status, converted, nowIso, sugId)
          .run();

        await db
          .prepare(
            `INSERT INTO audit_logs (id, actor_uid, actor_name, actor_role, action, details, target_id, created_at)
             VALUES (?, ?, ?, ?, 'RESPUESTA_CORPORACION', ?, ?, ?)`
          )
          .bind(`aud-${crypto.randomUUID()}`, user.uid, user.name, user.role, `Propuesta actualizada a ${status}`, sugId, nowIso)
          .run();

        const updated = await db.prepare('SELECT * FROM suggestions WHERE id = ?').bind(sugId).first();
        return jsonResponse({ suggestion: mapSuggestionRow(updated) }, 200, origin);
      }

      // Rentals ("Alquila en Cumbres") GET
      if (path === '/api/rentals' && request.method === 'GET') {
        const { results } = await db.prepare('SELECT * FROM rentals ORDER BY created_at DESC LIMIT 100').all();
        return jsonResponse({ rentals: (results || []).map(mapRentalRow) }, 200, origin);
      }

      // Rentals ("Alquila en Cumbres") POST — Any registered citizen/user; max 10 photos!
      if (path === '/api/rentals' && request.method === 'POST') {
        const user = await getAuthenticatedUser(request, db);
        if (!user) return jsonResponse({ error: 'Inicia sesión como vecino o usuario para publicar una vivienda.' }, 401, origin);

        const body = await request.json();
        const title = String(body.title || '').trim().slice(0, 180);
        const zone = String(body.zone || 'Casco urbano de Cumbres Mayores').trim().slice(0, 140);
        const priceLabel = String(body.priceLabel || '').trim().slice(0, 100);
        const capacity = Math.min(Math.max(Number(body.capacity) || 4, 1), 30);
        const bedrooms = Math.min(Math.max(Number(body.bedrooms) || 2, 1), 15);
        const contactPhone = String(body.contactPhone || '').trim().slice(0, 40);
        const contactEmail = String(body.contactEmail || user.email || '').trim().slice(0, 140);
        const availabilityTag = String(body.availabilityTag || 'Fiestas y fines de semana').trim().slice(0, 100);
        const description = String(body.description || '').trim().slice(0, 3500);
        const rawImages = Array.isArray(body.images) ? body.images : [];

        if (rawImages.length > 10) {
          return jsonResponse({ error: 'Puedes subir un máximo de 10 fotografías por vivienda.' }, 400, origin);
        }
        if (title.length < 4 || priceLabel.length < 2 || description.length < 20) {
          return jsonResponse({ error: 'Completa el título, el precio orientativo y la descripción detallada de la casa.' }, 400, origin);
        }
        if (!contactPhone && !contactEmail) {
          return jsonResponse({ error: 'Indica al menos un teléfono/WhatsApp o correo de contacto.' }, 400, origin);
        }

        const images = rawImages.slice(0, 10).map(sanitizeStoredImage).filter(Boolean);
        const id = `rent-${crypto.randomUUID()}`;
        const nowIso = new Date().toISOString();

        await db
          .prepare(
            `INSERT INTO rentals (id, owner_id, owner_name, title, zone, price_label, capacity, bedrooms, contact_phone, contact_email, availability_tag, description, images, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(
            id,
            user.uid,
            user.name,
            title,
            zone,
            priceLabel,
            capacity,
            bedrooms,
            contactPhone,
            contactEmail,
            availabilityTag,
            description,
            JSON.stringify(images),
            nowIso,
            nowIso
          )
          .run();

        const created = await db.prepare('SELECT * FROM rentals WHERE id = ?').bind(id).first();
        return jsonResponse({ rental: mapRentalRow(created) }, 201, origin);
      }

      // Rentals DELETE — Owner or Corporación Admin
      const rentalDelMatch = path.match(/^\/api\/rentals\/([^/]+)$/);
      if (rentalDelMatch && request.method === 'DELETE') {
        const user = await getAuthenticatedUser(request, db);
        if (!user) return jsonResponse({ error: 'Inicia sesión primero.' }, 401, origin);

        const rentId = rentalDelMatch[1];
        const row = await db.prepare('SELECT id, owner_id FROM rentals WHERE id = ?').bind(rentId).first();
        if (!row) return jsonResponse({ error: 'Anuncio no encontrado.' }, 404, origin);

        if (row.owner_id !== user.uid && user.role !== 'admin') {
          return jsonResponse({ error: 'Solo el propietario del anuncio o la Corporación pueden retirarlo.' }, 403, origin);
        }

        await db.prepare('DELETE FROM rentals WHERE id = ?').bind(rentId).run();
        return jsonResponse({ ok: true, deletedId: rentId }, 200, origin);
      }

      // Rentals Toggle Availability Status (`disponible` / `ocupada`) — Owner or Corporación Admin
      const rentalStatusMatch = path.match(/^\/api\/rentals\/([^/]+)\/status$/);
      if (rentalStatusMatch && request.method === 'PATCH') {
        const user = await getAuthenticatedUser(request, db);
        if (!user) return jsonResponse({ error: 'Inicia sesión primero.' }, 401, origin);

        const rentId = rentalStatusMatch[1];
        const row = await db.prepare('SELECT * FROM rentals WHERE id = ?').bind(rentId).first();
        if (!row) return jsonResponse({ error: 'Anuncio no encontrado.' }, 404, origin);

        if (row.owner_id !== user.uid && user.role !== 'admin') {
          return jsonResponse({ error: 'Solo el propietario del anuncio o la Corporación pueden cambiar su disponibilidad.' }, 403, origin);
        }

        const body = await request.json();
        const nextStatus = body.availabilityStatus === 'ocupada' ? 'ocupada' : 'disponible';
        const nowIso = new Date().toISOString();

        await db
          .prepare('UPDATE rentals SET availability_status = ?, updated_at = ? WHERE id = ?')
          .bind(nextStatus, nowIso, rentId)
          .run();

        const updated = await db.prepare('SELECT * FROM rentals WHERE id = ?').bind(rentId).first();
        return jsonResponse({ rental: mapRentalRow(updated) }, 200, origin);
      }

      // Rentals Verify by Council (`admin` ONLY)
      const rentalVerifyMatch = path.match(/^\/api\/rentals\/([^/]+)\/verify$/);
      if (rentalVerifyMatch && request.method === 'PATCH') {
        const user = await getAuthenticatedUser(request, db);
        if (!user || user.role !== 'admin') {
          return jsonResponse({ error: 'Solo la Corporación del Ayuntamiento puede verificar viviendas.' }, 403, origin);
        }

        const rentId = rentalVerifyMatch[1];
        const row = await db.prepare('SELECT * FROM rentals WHERE id = ?').bind(rentId).first();
        if (!row) return jsonResponse({ error: 'Anuncio no encontrado.' }, 404, origin);

        const body = await request.json();
        const nextVerified = body.verified ? 1 : 0;
        const nowIso = new Date().toISOString();

        await db
          .prepare('UPDATE rentals SET verified_by_council = ?, updated_at = ? WHERE id = ?')
          .bind(nextVerified, nowIso, rentId)
          .run();

        await db
          .prepare(
            `INSERT INTO audit_logs (id, actor_uid, actor_name, actor_role, action, details, target_id, created_at)
             VALUES (?, ?, ?, ?, 'VERIFICACION_ALQUILER', ?, ?, ?)`
          )
          .bind(
            `aud-${crypto.randomUUID()}`,
            user.uid,
            user.name,
            user.role,
            `${row.title} (${nextVerified ? 'Verificada' : 'Sin verificar'})`,
            rentId,
            nowIso
          )
          .run();

        const updated = await db.prepare('SELECT * FROM rentals WHERE id = ?').bind(rentId).first();
        return jsonResponse({ rental: mapRentalRow(updated) }, 200, origin);
      }

      // Rentals Report Listing (Any authenticated citizen)
      const rentalReportMatch = path.match(/^\/api\/rentals\/([^/]+)\/report$/);
      if (rentalReportMatch && request.method === 'POST') {
        const user = await getAuthenticatedUser(request, db);
        if (!user) return jsonResponse({ error: 'Inicia sesión para reportar un anuncio.' }, 401, origin);

        const rentId = rentalReportMatch[1];
        const row = await db.prepare('SELECT * FROM rentals WHERE id = ?').bind(rentId).first();
        if (!row) return jsonResponse({ error: 'Anuncio no encontrado.' }, 404, origin);

        const body = await request.json().catch(() => ({}));
        const reason = String(body.reason || 'Posible anuncio desactualizado o incorrecto').trim().slice(0, 200);
        const reportedBy = JSON.parse(row.reported_by || '[]');
        if (reportedBy.includes(user.uid)) {
          return jsonResponse({ error: 'Ya has enviado un aviso de revisión para esta vivienda.' }, 409, origin);
        }

        const nextReportedBy = [...reportedBy, user.uid];
        const nextCount = Number(row.reports_count || 0) + 1;
        const nowIso = new Date().toISOString();

        await db
          .prepare('UPDATE rentals SET reports_count = ?, reported_by = ?, updated_at = ? WHERE id = ?')
          .bind(nextCount, JSON.stringify(nextReportedBy), nowIso, rentId)
          .run();

        await db
          .prepare(
            `INSERT INTO audit_logs (id, actor_uid, actor_name, actor_role, action, details, target_id, created_at)
             VALUES (?, ?, ?, ?, 'REPORTE_ALQUILER', ?, ?, ?)`
          )
          .bind(`aud-${crypto.randomUUID()}`, user.uid, user.name, user.role, `${row.title}: ${reason}`, rentId, nowIso)
          .run();

        const updated = await db.prepare('SELECT * FROM rentals WHERE id = ?').bind(rentId).first();
        return jsonResponse({ rental: mapRentalRow(updated) }, 200, origin);
      }

      // Audit logs GET
      if (path === '/api/audit' && request.method === 'GET') {
        const { results } = await db.prepare('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 80').all();
        return jsonResponse(
          {
            logs: (results || []).map((l) => ({
              id: l.id,
              actorName: l.actor_name,
              actorRole: l.actor_role,
              action: l.action,
              details: l.details,
              timestamp: l.created_at
            }))
          },
          200,
          origin
        );
      }

      // Admin Users Directory & Role Assignment — STRICTLY `admin` (Corporación) ONLY!
      if (path === '/api/admin/users' && request.method === 'GET') {
        const user = await getAuthenticatedUser(request, db);
        if (!user || user.role !== 'admin') {
          return jsonResponse({ error: 'Acceso reservado exclusivamente a la Corporación Municipal.' }, 403, origin);
        }
        const { results } = await db
          .prepare('SELECT id, email, name, phone, role, department_id, created_at FROM users ORDER BY created_at DESC')
          .all();
        return jsonResponse(
          {
            users: (results || []).map((u) => ({
              uid: u.id,
              email: u.email,
              name: u.name,
              phone: u.phone,
              role: u.role,
              departmentId: u.department_id,
              createdAt: u.created_at
            }))
          },
          200,
          origin
        );
      }

      const roleMatch = path.match(/^\/api\/admin\/users\/([^/]+)\/role$/);
      if (roleMatch && request.method === 'PATCH') {
        const user = await getAuthenticatedUser(request, db);
        if (!user || user.role !== 'admin') {
          return jsonResponse({ error: 'Solo la Corporación del Ayuntamiento puede asignar roles.' }, 403, origin);
        }
        const targetUid = roleMatch[1];
        const body = await request.json();
        const newRole = ALLOWED_ROLES.includes(body.role) ? body.role : 'citizen';

        if (targetUid === user.uid && newRole !== 'admin') {
          return jsonResponse(
            { error: 'No puedes retirarte tu propio rol de Corporación para evitar bloquear la administración.' },
            400,
            origin
          );
        }

        const targetRow = await db.prepare('SELECT name FROM users WHERE id = ?').bind(targetUid).first();
        if (!targetRow) {
          return jsonResponse({ error: 'Usuario no encontrado.' }, 404, origin);
        }

        const nowIso = new Date().toISOString();

        await db
          .prepare('UPDATE users SET role = ?, updated_at = ? WHERE id = ?')
          .bind(newRole, nowIso, targetUid)
          .run();

        await db
          .prepare(
            `INSERT INTO audit_logs (id, actor_uid, actor_name, actor_role, action, details, target_id, created_at)
             VALUES (?, ?, ?, ?, 'ASIGNACION_ROL', ?, ?, ?)`
          )
          .bind(`aud-${crypto.randomUUID()}`, user.uid, user.name, user.role, `${targetRow.name} asignado a rol ${newRole}`, targetUid, nowIso)
          .run();

        return jsonResponse({ ok: true, uid: targetUid, role: newRole }, 200, origin);
      }

      return jsonResponse({ error: 'Ruta no encontrada' }, 404, origin);
    } catch (err) {
      console.error(JSON.stringify({ level: 'error', path, message: err.message }));
      return jsonResponse({ error: 'Error interno del servidor.' }, 500, origin);
    }
  }
};
