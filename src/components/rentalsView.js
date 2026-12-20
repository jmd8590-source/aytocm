/**
 * Alquila en Cumbres — Tablón Vecinal de Viviendas para Fiestas y Escapadas + Área Municipal de Caravanas y Autocaravanas
 * - Permite a ciudadanos y usuarios registrados de Cumbres Mayores promocionar su vivienda
 * - Subida de hasta 10 fotografías comprimidas por vivienda + descripción amplia (~10 líneas) con precio, plazas y contacto
 * - Recalca de forma destacada los espacios habilitados en el pueblo para caravanas y autocaravanas («El Cercao Largo»)
 */

import { html, renderHTML, sanitizeURL } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { Helpers } from '../utils/helpers.js';
import { store } from '../state/store.js';
import { AuthService } from '../services/authService.js';
import { RentalService, MAX_RENTAL_PHOTOS } from '../services/rentalService.js';
import { NotificationService } from '../services/notificationService.js';

export const RentalsView = {
  formOpen: false,
  filterStatus: 'all', // 'all' | 'disponible' | 'verified' | 'ocupada'
  pendingPhotos: [], // Array of { blob, previewUrl, name }
  cardSlideIndex: {},

  resetDraft() {
    for (const item of this.pendingPhotos) {
      if (item.previewUrl && item.previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(item.previewUrl);
      }
    }
    this.pendingPhotos = [];
  },

  render(container, { onRequireAuth }) {
    const { rentals, caravanArea } = store.getState();
    const user = AuthService.getCurrentUser();

    const filteredRentals = rentals.filter((r) => {
      if (this.filterStatus === 'disponible') return (r.availabilityStatus || 'disponible') === 'disponible';
      if (this.filterStatus === 'ocupada') return r.availabilityStatus === 'ocupada';
      if (this.filterStatus === 'verified') return Boolean(r.verifiedByCouncil);
      return true;
    });

    const availableCount = rentals.filter((r) => (r.availabilityStatus || 'disponible') === 'disponible').length;
    const verifiedCount = rentals.filter((r) => r.verifiedByCouncil).length;
    const occupiedCount = rentals.filter((r) => r.availabilityStatus === 'ocupada').length;

    renderHTML(
      container,
      html`
        <div class="bento-reveal" style="margin-bottom:1.35rem; display:flex; align-items:flex-end; justify-content:space-between; gap:1rem; flex-wrap:wrap;">
          <div>
            <p class="kicker">ALOJAMIENTO VECINAL EN FIESTAS, ROMERÍAS Y PUENTES · CUMBRES MAYORES</p>
            <h1 style="margin-top:0.2rem;">Alquila en Cumbres</h1>
            <p style="max-width:68ch; margin-top:0.45rem;">
              Cuando llegan <em>Saborea Cumbres Mayores</em>, el <em>Corpus Christi</em> o los puentes festivos, encontrar alojamiento en el pueblo se vuelve difícil. Aquí los vecinos y usuarios de Cumbres Mayores pueden dar a conocer sus viviendas directamente a quienes nos visitan.
            </p>
          </div>
          <button type="button" class="btn btn-primary btn-lg" id="toggle-rental-form-btn">
            ${Icons.svg(this.formOpen ? 'close' : 'plus', 18)}
            <span>${this.formOpen ? 'Cerrar formulario' : 'Anunciar mi casa en alquiler'}</span>
          </button>
        </div>

        <!-- AVISO DESTACADO: ESPACIOS HABILITADOS PARA CARAVANAS Y AUTOCARAVANAS EN CUMBRES MAYORES -->
        <section
          class="card caravan-highlight-card bento-reveal"
          style="--delay:35ms; margin-bottom:1.45rem;"
          aria-label="Espacios habilitados para caravanas y autocaravanas en Cumbres Mayores"
        >
          <div style="display:grid; grid-template-columns:1.25fr 0.95fr; gap:1.35rem; align-items:center;" class="caravan-bento-cols">
            <div>
              <div style="display:inline-flex; align-items:center; gap:0.5rem; margin-bottom:0.6rem;" class="caravan-pill-tag">
                ${Icons.svg('caravan', 17)}
                <span>ESPACIO MUNICIPAL HABILITADO · CARAVANAS Y AUTOCARAVANAS</span>
              </div>
              <h2 style="font-size:1.34rem; margin-bottom:0.45rem;">
                ${caravanArea.name}
              </h2>
              <p style="font-size:0.91rem; line-height:1.58; margin-bottom:0.85rem;">
                Si nos visitas en días de gran afluencia o viajas con tu casa a cuestas, <strong>en Cumbres Mayores también existen espacios públicos habilitados para instalarse en caravanas y autocaravanas</strong>. Se encuentra junto a la <strong>${caravanArea.accessRoad}</strong>, ${caravanArea.walkingDistance.toLowerCase()}, en una explanada elevada con vistas a la sierra.
              </p>
              <div class="callout" style="padding:0.7rem 0.95rem; font-size:0.82rem;">
                ${Icons.svg('alert', 16)}
                <span><strong>Norma de convivencia:</strong> ${caravanArea.civicNotice}</span>
              </div>
            </div>

            <div class="caravan-services-box">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; padding-bottom:0.65rem; margin-bottom:0.65rem; border-bottom:1px solid var(--border-hairline);">
                <strong style="font-size:0.9rem; color:var(--text-primary);">Servicios del área</strong>
                <span class="badge badge-resuelta">${caravanArea.price.split('·')[0].trim()}</span>
              </div>
              <ul class="caravan-services-list">
                <li>
                  ${Icons.svg('check', 15)}
                  <span><strong>Capacidad:</strong> ${caravanArea.spots}.</span>
                </li>
                ${caravanArea.services.map(
                  (srv) => html`
                    <li>
                      ${Icons.svg('check', 15)}
                      <span>${srv}</span>
                    </li>
                  `
                )}
              </ul>
            </div>
          </div>
        </section>

        <!-- FORMULARIO PARA PUBLICAR VIVIENDA (MÁX. 10 FOTOS + DESCRIPCIÓN ~10 LÍNEAS) -->
        ${this.formOpen ? this.renderPublishForm(user) : ''}

        <!-- LISTADO DE VIVIENDAS EN ALQUILER -->
        <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap; margin-bottom:0.85rem;">
          <div>
            <p class="kicker">TRATO DIRECTO CON VECINOS DE CUMBRES MAYORES</p>
            <h2 style="margin-top:0.15rem;">Casas publicadas (${filteredRentals.length})</h2>
          </div>
          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;" role="group" aria-label="Filtrar viviendas por disponibilidad">
            <button type="button" class="trail-filter-pill ${this.filterStatus === 'all' ? 'active' : ''}" data-rental-filter="all">
              Todas <strong class="mono">${rentals.length}</strong>
            </button>
            <button type="button" class="trail-filter-pill ${this.filterStatus === 'disponible' ? 'active' : ''}" data-rental-filter="disponible">
              Disponibles <strong class="mono">${availableCount}</strong>
            </button>
            <button type="button" class="trail-filter-pill ${this.filterStatus === 'verified' ? 'active' : ''}" data-rental-filter="verified">
              Verificadas <strong class="mono">${verifiedCount}</strong>
            </button>
            <button type="button" class="trail-filter-pill ${this.filterStatus === 'ocupada' ? 'active' : ''}" data-rental-filter="ocupada">
              Ocupadas <strong class="mono">${occupiedCount}</strong>
            </button>
          </div>
        </div>

        ${filteredRentals.length === 0
          ? html`<div class="card"><p>No hay viviendas con este filtro ahora mismo. Recuerda que también puedes instalarte en el Área Municipal de Autocaravanas «El Cercao Largo».</p></div>`
          : html`
              <div class="editorial-grid-2">
                ${filteredRentals.map((rental, idx) => this.renderRentalCard(rental, idx, user))}
              </div>
            `}
      `
    );

    this.bindEvents(container, { onRequireAuth });
  },

  renderPublishForm(user) {
    return html`
      <section class="card bento-reveal" style="margin-bottom:1.6rem; border-color:var(--brand-primary);" aria-label="Formulario para promocionar vivienda en Cumbres Mayores">
        <div class="card-header">
          <div>
            <p class="kicker">PROMOCIONA TU VIVIENDA EN EL PORTAL</p>
            <h2 style="margin-top:0.2rem;">Publicar casa en «Alquila en Cumbres»</h2>
          </div>
          <span class="tracking-pill">${this.pendingPhotos.length} / ${MAX_RENTAL_PHOTOS} fotos</span>
        </div>

        ${!user
          ? html`
              <div class="callout" style="margin-bottom:1.15rem; justify-content:space-between; align-items:center; flex-wrap:wrap;">
                <div style="display:flex; align-items:center; gap:0.6rem;">
                  ${Icons.svg('user', 18)}
                  <span>Para publicar tu anuncio necesitas entrar con tu cuenta de vecino o registrarte en un momento.</span>
                </div>
                <button type="button" class="btn btn-primary btn-sm" id="rental-login-prompt-btn">
                  Entrar o registrarme
                </button>
              </div>
            `
          : ''}

        <form id="publish-rental-form" novalidate>
          <div class="editorial-grid-2" style="margin-bottom:1rem;">
            <div class="form-group">
              <label class="form-label" for="rent-title">Título del anuncio *</label>
              <input
                class="form-control"
                id="rent-title"
                name="title"
                type="text"
                maxlength="160"
                required
                placeholder="Ej. Casa serrana con chimenea y patio cerca del Castillo"
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="rent-zone">Calle o zona de Cumbres Mayores *</label>
              <input
                class="form-control"
                id="rent-zone"
                name="zone"
                type="text"
                maxlength="120"
                required
                placeholder="Ej. Calle La Portá / Entorno Plaza de España"
              />
            </div>
          </div>

          <div class="rental-form-grid-4" style="margin-bottom:1rem;">
            <div class="form-group">
              <label class="form-label" for="rent-price">Precio y tarifa *</label>
              <input
                class="form-control"
                id="rent-price"
                name="priceLabel"
                type="text"
                maxlength="90"
                required
                placeholder="Ej. 120 € / noche (casa completa)"
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="rent-capacity">Capacidad (plazas) *</label>
              <input
                class="form-control"
                id="rent-capacity"
                name="capacity"
                type="number"
                min="1"
                max="30"
                value="4"
                required
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="rent-bedrooms">Habitaciones *</label>
              <input
                class="form-control"
                id="rent-bedrooms"
                name="bedrooms"
                type="number"
                min="1"
                max="15"
                value="2"
                required
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="rent-availability">Disponibilidad</label>
              <select class="form-control" id="rent-availability" name="availabilityTag">
                <option value="Fiestas, Saborea Cumbres y Corpus">Fiestas, Saborea Cumbres y Corpus</option>
                <option value="Puentes, romerías y fines de semana">Puentes, romerías y fines de semana</option>
                <option value="Disponible todo el año">Disponible todo el año</option>
                <option value="Quincenas de verano y fiestas">Quincenas de verano y fiestas</option>
              </select>
            </div>
          </div>

          <div class="editorial-grid-2" style="margin-bottom:1rem;">
            <div class="form-group">
              <label class="form-label" for="rent-phone">Teléfono / WhatsApp de contacto *</label>
              <input
                class="form-control"
                id="rent-phone"
                name="contactPhone"
                type="tel"
                maxlength="35"
                value="${user?.phone || ''}"
                placeholder="Ej. 654 321 987"
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="rent-email">Correo electrónico (opcional si indicas teléfono)</label>
              <input
                class="form-control"
                id="rent-email"
                name="contactEmail"
                type="email"
                maxlength="120"
                value="${user?.email || ''}"
                placeholder="vecino@correo.es"
              />
            </div>
          </div>

          <div class="form-group" style="margin-bottom:1.1rem;">
            <div style="display:flex; justify-content:space-between; align-items:baseline; gap:0.5rem; flex-wrap:wrap;">
              <label class="form-label" for="rent-description">Descripción detallada de la vivienda (unas 10 líneas) *</label>
              <span class="form-hint">Explica estancias, camas, cocina/calefacción, precio en fiestas, estancia mínima y normas</span>
            </div>
            <textarea
              class="form-control"
              id="rent-description"
              name="description"
              rows="10"
              maxlength="3500"
              required
              placeholder="Describe tu casa con detalle (aprox. 8–12 líneas): distribución, número de camas y baños, si cuenta con chimenea, patio o calefacción, precio por noche o paquete para fiestas (Corpus Christi, Saborea Cumbres Mayores, Semana Santa), facilidad de aparcamiento y normas de la vivienda..."
            ></textarea>
          </div>

          <!-- SUBIDA DE HASTA 10 FOTOS DE LA VIVIENDA -->
          <div class="form-group" style="margin-bottom:1.25rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.45rem;">
              <label class="form-label" for="rent-photos-input" style="margin-bottom:0;">
                Fotografías de la vivienda (mínimo 1, máximo ${MAX_RENTAL_PHOTOS} fotos) *
              </label>
              <span class="mono" style="font-size:0.78rem; color:var(--brand-primary); font-weight:600;">
                ${this.pendingPhotos.length} de ${MAX_RENTAL_PHOTOS} seleccionadas
              </span>
            </div>

            <label for="rent-photos-input" class="dropzone" style="padding:1.35rem 1rem;">
              <div style="color:var(--brand-primary); margin-bottom:0.35rem;">${Icons.svg('camera', 24)}</div>
              <div style="font-weight:600; font-size:0.92rem; color:var(--text-primary);">
                Pulsa para añadir fotos de las habitaciones, salón, fachada o patio
              </div>
              <div class="form-hint" style="margin-top:0.2rem;">
                Puedes seleccionar hasta ${MAX_RENTAL_PHOTOS} imágenes (se optimizan automáticamente para cargar rápido en el móvil).
              </div>
              <input
                id="rent-photos-input"
                type="file"
                accept="image/*"
                multiple
                class="sr-only"
                ${this.pendingPhotos.length >= MAX_RENTAL_PHOTOS ? 'disabled' : ''}
              />
            </label>

            ${this.pendingPhotos.length > 0
              ? html`
                  <div class="rental-thumbs-grid" id="rental-thumbs-list" aria-label="Vista previa de fotografías seleccionadas">
                    ${this.pendingPhotos.map(
                      (p, idx) => html`
                        <div class="rental-thumb-item">
                          <img src="${sanitizeURL(p.previewUrl)}" alt="Foto ${idx + 1} de la vivienda" />
                          <span class="rental-thumb-index">${idx + 1}</span>
                          <button
                            type="button"
                            class="rental-thumb-remove"
                            data-remove-rental-photo="${idx}"
                            aria-label="Quitar foto ${idx + 1}"
                          >
                            ${Icons.svg('close', 13)}
                          </button>
                        </div>
                      `
                    )}
                  </div>
                `
              : ''}
          </div>

          <div style="display:flex; justify-content:flex-end; gap:0.75rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary" id="cancel-rental-form-btn">Cancelar</button>
            <button type="submit" class="btn btn-primary" id="submit-rental-btn">
              ${Icons.svg('check', 17)}
              <span>Publicar vivienda en Alquila en Cumbres</span>
            </button>
          </div>
        </form>
      </section>
    `;
  },

  renderRentalCard(rental, idx, user) {
    const photos = Array.isArray(rental.images) && rental.images.length > 0
      ? rental.images
      : ['./img/real/pueblo-tejados.webp'];
    const activeSlide = Math.min(this.cardSlideIndex[rental.id] || 0, photos.length - 1);
    const currentImg = photos[activeSlide];
    const isAdmin = Boolean(user && user.role === 'admin');
    const isOwner = Boolean(user && user.uid === rental.ownerId);
    const canManage = isOwner || isAdmin;
    const isOccupied = rental.availabilityStatus === 'ocupada';
    const hasReported = Boolean(user && Array.isArray(rental.reportedBy) && rental.reportedBy.includes(user.uid));
    const paragraphs = String(rental.description || '')
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);

    return html`
      <article
        class="card bento-reveal heritage-photo-card rental-card"
        style="--delay:${idx * 55}ms; padding:0; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between; ${isOccupied ? 'opacity:0.92;' : ''}"
      >
        <div>
          <div class="heritage-img-frame rental-gallery-frame">
            <img
              src="${sanitizeURL(currentImg)}"
              alt="${rental.title} — Foto ${activeSlide + 1} de ${photos.length}"
              loading="${idx < 2 ? 'eager' : 'lazy'}"
            />
            <div class="heritage-img-badges">
              <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
                <span class="trail-diff-badge ${isOccupied ? 'trail-diff-media' : 'trail-diff-baja'}">
                  ${isOccupied ? 'Ocupada en fiestas' : 'Disponible'}
                </span>
                ${rental.verifiedByCouncil
                  ? html`
                      <span class="tracking-pill" style="background:rgba(255,253,249,0.96); color:#123524; display:inline-flex; align-items:center; gap:0.25rem;">
                        ${Icons.svg('shield', 12)}
                        <span>Verificada</span>
                      </span>
                    `
                  : ''}
              </div>
              <span class="culture-media-badge" style="position:static;">
                Foto ${activeSlide + 1} / ${photos.length}
              </span>
            </div>

            ${photos.length > 1
              ? html`
                  <button
                    type="button"
                    class="rental-carousel-btn prev"
                    data-rental-prev="${rental.id}"
                    aria-label="Fotografía anterior"
                  >
                    ${Icons.svg('chevronLeft', 17)}
                  </button>
                  <button
                    type="button"
                    class="rental-carousel-btn next"
                    data-rental-next="${rental.id}"
                    aria-label="Fotografía siguiente"
                  >
                    ${Icons.svg('chevronRight', 17)}
                  </button>
                `
              : ''}
          </div>

          <div style="padding:1.35rem 1.5rem 0.9rem;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem; flex-wrap:wrap; margin-bottom:0.35rem;">
              <span class="form-hint" style="display:inline-flex; align-items:center; gap:0.3rem;">
                ${Icons.svg('pin', 13)}
                <span>${rental.zone}</span>
              </span>
              <strong class="rental-price-tag">${rental.priceLabel}</strong>
            </div>

            <h2 style="font-size:1.25rem; margin-bottom:0.65rem; line-height:1.28;">${rental.title}</h2>

            <div class="trail-specs-row" style="margin-bottom:0.8rem;">
              <span class="trail-spec-chip">
                ${Icons.svg('users', 14)}
                <strong>Hasta ${rental.capacity} plazas</strong>
              </span>
              <span class="trail-spec-chip">
                ${Icons.svg('bed', 14)}
                <span>${rental.bedrooms} ${rental.bedrooms === 1 ? 'dormitorio' : 'dormitorios'}</span>
              </span>
              <span class="trail-spec-chip">
                ${Icons.svg('user', 14)}
                <span>Anuncia: ${rental.ownerName}</span>
              </span>
            </div>

            <div class="rental-description-block">
              ${paragraphs.map((p) => html`<p>${p}</p>`)}
            </div>
          </div>
        </div>

        <div
          style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; padding:0.95rem 1.5rem 1.25rem; border-top:1px solid var(--border-hairline);"
        >
          <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap; font-size:0.82rem;">
            ${rental.contactPhone
              ? html`
                  <span class="trail-spec-chip" style="background:var(--brand-primary-soft); color:var(--brand-primary); font-weight:600;">
                    ${Icons.svg('phone', 14)}
                    <span>${rental.contactPhone}</span>
                  </span>
                `
              : ''}
            ${rental.contactEmail
              ? html`<span style="color:var(--text-muted);">${rental.contactEmail}</span>`
              : ''}
          </div>

          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
            ${isAdmin && rental.reportsCount > 0
              ? html`<span class="admin-new-pill" style="margin-left:0;">${rental.reportsCount} aviso(s)</span>`
              : ''}
            ${canManage
              ? html`
                  <button
                    type="button"
                    class="btn btn-secondary btn-sm"
                    data-toggle-rental-status="${rental.id}"
                    data-next-status="${isOccupied ? 'disponible' : 'ocupada'}"
                  >
                    <span>${isOccupied ? 'Marcar disponible' : 'Marcar ocupada'}</span>
                  </button>
                `
              : ''}
            ${isAdmin
              ? html`
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm"
                    data-toggle-rental-verify="${rental.id}"
                    data-next-verify="${rental.verifiedByCouncil ? '0' : '1'}"
                  >
                    ${Icons.svg('shield', 14)}
                    <span>${rental.verifiedByCouncil ? 'Quitar sello' : 'Verificar'}</span>
                  </button>
                `
              : ''}
            ${canManage
              ? html`
                  <button type="button" class="btn btn-ghost btn-sm" data-delete-rental="${rental.id}" style="color:var(--brand-accent);">
                    ${Icons.svg('trash', 14)}
                    <span>Retirar</span>
                  </button>
                `
              : html`
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm"
                    data-report-rental="${rental.id}"
                    ${hasReported ? 'disabled' : ''}
                    title="Avisar a la Corporación si el anuncio está desactualizado o es incorrecto"
                  >
                    ${Icons.svg('alert', 14)}
                    <span>${hasReported ? 'Reportado' : 'Reportar'}</span>
                  </button>
                `}
            <button type="button" class="btn btn-secondary btn-sm" data-open-rental="${rental.id}">
              <span>Ver ficha (${photos.length})</span>
            </button>
          </div>
        </div>
      </article>
    `;
  },

  openDetailModal(rental, dialogEl) {
    if (!dialogEl || !rental) return;
    const photos = Array.isArray(rental.images) && rental.images.length > 0
      ? rental.images
      : ['./img/real/pueblo-tejados.webp'];
    let modalIdx = 0;

    const renderModal = () => {
      const paragraphs = String(rental.description || '')
        .split(/\n+/)
        .map((l) => l.trim())
        .filter(Boolean);

      renderHTML(
        dialogEl,
        html`
          <div class="dialog-inner">
            <div class="dialog-header">
              <div>
                <p class="kicker">${rental.zone} · ${rental.availabilityTag}</p>
                <h2 style="font-size:1.3rem; margin-top:0.15rem;">${rental.title}</h2>
              </div>
              <button type="button" class="topbar-control-btn" id="close-rental-modal" aria-label="Cerrar">
                ${Icons.svg('close', 16)}
              </button>
            </div>

            <div class="dialog-body" style="display:flex; flex-direction:column; gap:1.1rem;">
              <div class="heritage-img-frame" style="border-radius:16px;">
                <img src="${sanitizeURL(photos[modalIdx])}" alt="${rental.title} — Foto ${modalIdx + 1}" />
                <div class="heritage-img-badges">
                  <span class="tracking-pill" style="background:rgba(255,253,249,0.94); color:#1D1B16;">
                    ${rental.priceLabel}
                  </span>
                  <span class="culture-media-badge" style="position:static;">
                    Foto ${modalIdx + 1} de ${photos.length}
                  </span>
                </div>
                ${photos.length > 1
                  ? html`
                      <button type="button" class="rental-carousel-btn prev" id="modal-photo-prev" aria-label="Anterior">
                        ${Icons.svg('chevronLeft', 18)}
                      </button>
                      <button type="button" class="rental-carousel-btn next" id="modal-photo-next" aria-label="Siguiente">
                        ${Icons.svg('chevronRight', 18)}
                      </button>
                    `
                  : ''}
              </div>

              ${photos.length > 1
                ? html`
                    <div class="rental-thumbs-grid" style="margin-top:0;">
                      ${photos.map(
                        (imgUrl, i) => html`
                          <button
                            type="button"
                            class="rental-thumb-item ${i === modalIdx ? 'selected' : ''}"
                            data-modal-thumb="${i}"
                            style="padding:0; cursor:pointer;"
                            aria-label="Ver fotografía ${i + 1}"
                          >
                            <img src="${sanitizeURL(imgUrl)}" alt="Miniatura ${i + 1}" />
                          </button>
                        `
                      )}
                    </div>
                  `
                : ''}

              <div class="trail-specs-row">
                <span class="trail-spec-chip">${Icons.svg('users', 14)} <strong>${rental.capacity} plazas</strong></span>
                <span class="trail-spec-chip">${Icons.svg('bed', 14)} <span>${rental.bedrooms} dormitorios</span></span>
                <span class="trail-spec-chip">${Icons.svg('user', 14)} <span>Publicado por ${rental.ownerName}</span></span>
                <span class="trail-spec-chip"><span>${Helpers.formatDate(rental.createdAt, false)}</span></span>
              </div>

              <div class="rental-description-full">
                ${paragraphs.map((p) => html`<p>${p}</p>`)}
              </div>

              <div class="callout" style="justify-content:space-between; align-items:center; flex-wrap:wrap;">
                <div>
                  <div style="font-weight:700; color:var(--text-primary); margin-bottom:0.15rem;">Contacto directo con el propietario</div>
                  <div style="font-size:0.88rem;">
                    ${rental.contactPhone ? `Teléfono / WhatsApp: ${rental.contactPhone}` : ''}
                    ${rental.contactPhone && rental.contactEmail ? ' · ' : ''}
                    ${rental.contactEmail ? `Correo: ${rental.contactEmail}` : ''}
                  </div>
                </div>
                ${rental.contactPhone
                  ? html`
                      <a
                        class="btn btn-primary btn-sm"
                        href="${sanitizeURL(`tel:${rental.contactPhone.replace(/[^+\d]/g, '')}`)}"
                      >
                        ${Icons.svg('phone', 14)}
                        <span>Llamar</span>
                      </a>
                    `
                  : ''}
              </div>
            </div>
          </div>
        `
      );

      dialogEl.querySelector('#close-rental-modal')?.addEventListener('click', () => dialogEl.close());
      dialogEl.querySelector('#modal-photo-prev')?.addEventListener('click', () => {
        modalIdx = (modalIdx - 1 + photos.length) % photos.length;
        renderModal();
      });
      dialogEl.querySelector('#modal-photo-next')?.addEventListener('click', () => {
        modalIdx = (modalIdx + 1) % photos.length;
        renderModal();
      });
      dialogEl.querySelectorAll('[data-modal-thumb]').forEach((btn) => {
        btn.addEventListener('click', () => {
          modalIdx = Number(btn.dataset.modalThumb) || 0;
          renderModal();
        });
      });
    };

    renderModal();
    if (!dialogEl.open) dialogEl.showModal();
  },

  bindEvents(container, { onRequireAuth }) {
    const { rentals } = store.getState();

    container.querySelector('#toggle-rental-form-btn')?.addEventListener('click', () => {
      this.formOpen = !this.formOpen;
      this.render(container, { onRequireAuth });
    });

    container.querySelector('#cancel-rental-form-btn')?.addEventListener('click', () => {
      this.resetDraft();
      this.formOpen = false;
      this.render(container, { onRequireAuth });
    });

    container.querySelector('#rental-login-prompt-btn')?.addEventListener('click', () => {
      if (onRequireAuth) onRequireAuth();
    });

    const fileInput = container.querySelector('#rent-photos-input');
    fileInput?.addEventListener('change', async (ev) => {
      const files = Array.from(ev.target.files || []);
      if (files.length === 0) return;

      const remainingSlots = MAX_RENTAL_PHOTOS - this.pendingPhotos.length;
      if (files.length > remainingSlots) {
        NotificationService.showToast(
          'Máximo 10 fotografías',
          `Solo puedes subir hasta ${MAX_RENTAL_PHOTOS} fotos por vivienda. Se añadirán las primeras ${Math.max(remainingSlots, 0)}.`,
          'warning'
        );
      }

      const allowedFiles = files.slice(0, Math.max(remainingSlots, 0));
      for (const file of allowedFiles) {
        try {
          const blob = await Helpers.compressImageToBlob(file, 780, 0.72);
          const previewUrl = URL.createObjectURL(blob);
          this.pendingPhotos.push({ blob, previewUrl, name: file.name });
        } catch {
          NotificationService.showToast('Imagen no válida', `No se pudo procesar "${file.name}".`, 'warning');
        }
      }

      // Preserve typed values before re-rendering thumbnails
      const saved = this.captureFormFields(container);
      this.render(container, { onRequireAuth });
      this.restoreFormFields(container, saved);
    });

    container.querySelectorAll('[data-remove-rental-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.removeRentalPhoto);
        const removed = this.pendingPhotos[idx];
        if (removed?.previewUrl?.startsWith('blob:')) {
          URL.revokeObjectURL(removed.previewUrl);
        }
        this.pendingPhotos.splice(idx, 1);
        const saved = this.captureFormFields(container);
        this.render(container, { onRequireAuth });
        this.restoreFormFields(container, saved);
      });
    });

    container.querySelector('#publish-rental-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!AuthService.getCurrentUser()) {
        if (onRequireAuth) onRequireAuth();
        return;
      }

      const form = ev.currentTarget;
      const submitBtn = container.querySelector('#submit-rental-btn');
      const payload = {
        title: form.elements.title?.value || '',
        zone: form.elements.zone?.value || '',
        priceLabel: form.elements.priceLabel?.value || '',
        capacity: Number(form.elements.capacity?.value || 4),
        bedrooms: Number(form.elements.bedrooms?.value || 2),
        availabilityTag: form.elements.availabilityTag?.value || 'Fiestas y fines de semana',
        contactPhone: form.elements.contactPhone?.value || '',
        contactEmail: form.elements.contactEmail?.value || '',
        description: form.elements.description?.value || ''
      };

      try {
        if (submitBtn) submitBtn.disabled = true;
        await RentalService.createRental(
          payload,
          this.pendingPhotos.map((p) => p.blob)
        );
        this.resetDraft();
        this.formOpen = false;
        this.render(container, { onRequireAuth });
      } catch (err) {
        NotificationService.showToast('Revisa los datos', err.message, 'warning');
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    container.querySelectorAll('[data-rental-prev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.rentalPrev;
        const r = rentals.find((item) => item.id === id);
        if (!r || !r.images?.length) return;
        const curr = this.cardSlideIndex[id] || 0;
        this.cardSlideIndex[id] = (curr - 1 + r.images.length) % r.images.length;
        this.render(container, { onRequireAuth });
      });
    });

    container.querySelectorAll('[data-rental-next]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.rentalNext;
        const r = rentals.find((item) => item.id === id);
        if (!r || !r.images?.length) return;
        const curr = this.cardSlideIndex[id] || 0;
        this.cardSlideIndex[id] = (curr + 1) % r.images.length;
        this.render(container, { onRequireAuth });
      });
    });

    container.querySelectorAll('[data-open-rental]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const r = rentals.find((item) => item.id === btn.dataset.openRental);
        if (r) this.openDetailModal(r, document.getElementById('app-dialog'));
      });
    });

    container.querySelectorAll('[data-rental-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.filterStatus = btn.dataset.rentalFilter;
        this.render(container, { onRequireAuth });
      });
    });

    container.querySelectorAll('[data-toggle-rental-status]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          btn.disabled = true;
          await RentalService.toggleAvailability(btn.dataset.toggleRentalStatus, btn.dataset.nextStatus);
          this.render(container, { onRequireAuth });
        } catch (err) {
          NotificationService.showToast('Error', err.message, 'warning');
          btn.disabled = false;
        }
      });
    });

    container.querySelectorAll('[data-toggle-rental-verify]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          btn.disabled = true;
          await RentalService.toggleVerified(btn.dataset.toggleRentalVerify, btn.dataset.nextVerify === '1');
          this.render(container, { onRequireAuth });
        } catch (err) {
          NotificationService.showToast('Permiso denegado', err.message, 'warning');
          btn.disabled = false;
        }
      });
    });

    container.querySelectorAll('[data-report-rental]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!AuthService.getCurrentUser()) {
          if (onRequireAuth) onRequireAuth();
          return;
        }
        try {
          btn.disabled = true;
          await RentalService.reportRental(btn.dataset.reportRental, 'Solicitud de revisión desde el tablón vecinal');
          this.render(container, { onRequireAuth });
        } catch (err) {
          NotificationService.showToast('Aviso', err.message, 'warning');
          btn.disabled = false;
        }
      });
    });

    container.querySelectorAll('[data-delete-rental]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.deleteRental;
        try {
          await RentalService.deleteRental(id);
          this.render(container, { onRequireAuth });
        } catch (err) {
          NotificationService.showToast('No se pudo retirar', err.message, 'warning');
        }
      });
    });
  },

  captureFormFields(container) {
    const form = container.querySelector('#publish-rental-form');
    if (!form) return null;
    const fields = ['title', 'zone', 'priceLabel', 'capacity', 'bedrooms', 'availabilityTag', 'contactPhone', 'contactEmail', 'description'];
    const out = {};
    for (const f of fields) {
      if (form.elements[f]) out[f] = form.elements[f].value;
    }
    return out;
  },

  restoreFormFields(container, saved) {
    const form = container.querySelector('#publish-rental-form');
    if (!form || !saved) return;
    for (const [k, v] of Object.entries(saved)) {
      if (form.elements[k] && v !== undefined) {
        form.elements[k].value = v;
      }
    }
  }
};
