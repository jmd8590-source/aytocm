/**
 * Security Utilities — Strict Auto-Escaping HTML Tagged Template (Fixes Audit A-07)
 * Every interpolated value in html`...` is escaped automatically unless explicitly wrapped in raw().
 */

class RawHTML {
  constructor(value) {
    this.value = String(value ?? '');
  }
}

export function raw(str) {
  return new RawHTML(str);
}

export function escapeHTML(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

/**
 * Safe tagged template literal for building HTML strings.
 * Arrays are joined safely; RawHTML instances are inserted as trusted static markup (e.g., SVG icons).
 */
export function html(strings, ...values) {
  let out = '';
  for (let i = 0; i < strings.length; i++) {
    out += strings[i];
    if (i < values.length) {
      const val = values[i];
      if (val instanceof RawHTML) {
        out += val.value;
      } else if (Array.isArray(val)) {
        out += val.map(item => (item instanceof RawHTML ? item.value : escapeHTML(item))).join('');
      } else {
        out += escapeHTML(val);
      }
    }
  }
  return new RawHTML(out);
}

export function renderHTML(container, safeTemplate) {
  if (!container) return;
  container.innerHTML = safeTemplate instanceof RawHTML ? safeTemplate.value : escapeHTML(safeTemplate);
}

export function sanitizeURL(url) {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('blob:') ||
    /^tel:\+?[\d\s-]+$/.test(trimmed)
  ) {
    return trimmed;
  }
  return '';
}

export const Security = {
  escapeHTML,
  sanitizeHTML: escapeHTML,
  sanitizeURL,
  html,
  raw,
  renderHTML,

  evaluatePasswordStrength(password) {
    if (!password) return { score: 0, label: 'Vacía', isAcceptable: false };
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z\d]/.test(password)) score++;

    let label = 'Débil';
    let isAcceptable = false;
    if (score >= 4) {
      label = 'Segura';
      isAcceptable = true;
    } else if (score === 3) {
      label = 'Aceptable';
      isAcceptable = true;
    } else if (score === 2) {
      label = 'Media';
    }
    return { score, label, isAcceptable };
  }
};
