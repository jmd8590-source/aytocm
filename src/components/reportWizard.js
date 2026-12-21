/**
 * Asistente en 3 pasos — "Avisar de incidencia" (en cualquier punto de Cumbres Mayores)
 */

import { html, renderHTML } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { I18n } from '../utils/i18n.js';
import { Helpers } from '../utils/helpers.js';
import { store } from '../state/store.js';
import { STREETS } from '../state/seedData.js';
import { IncidentService } from '../services/incidentService.js';
import { AuthService } from '../services/authService.js';
import { NotificationService } from '../services/notificationService.js';
import { MapComponent } from './mapComponent.js';

export const ReportWizard = {
  step: 1,
  addingCustomType: false,
  customTypeDraft: '',
  photoBlobs: [],
  photoPreviews: [],
  form: {
    title: '',
    description: '',
    category: 'vias',
    categoryLockedByUser: false,
    urgency: 'media',
    street: STREETS[0].name,
    streetNumber: '',
    lat: STREETS[0].lat,
    lng: STREETS[0].lng
  },

  reset(prefill = {}) {
    this.step = 1;
    this.addingCustomType = false;
    this.customTypeDraft = '';
    this.photoBlobs = [];
    this.photoPreviews = [];
    this.form = {
      title: prefill.title || '',
      description: prefill.description || '',
      category: prefill.category || 'vias',
      categoryLockedByUser: Boolean(prefill.category),
      urgency: prefill.urgency || 'media',
      street: prefill.street || STREETS[0].name,
      streetNumber: '',
      lat: prefill.lat || STREETS[0].lat,
      lng: prefill.lng || STREETS[0].lng
    };
  },

  render(container, { onDone, onOpenIncident, onRequireAuth }) {
    const categories = store.getState().categories;
    const duplicates = this.step >= 2 ? IncidentService.findDuplicates(this.form.lat, this.form.lng, this.form.category, 50) : [];

    renderHTML(
      container,
      html`
        <div class="wizard-shell bento-reveal">
          <div style="margin-bottom:1.25rem;">
            <p class="kicker">${I18n.t('wiz_kicker')}</p>
            <h1 style="margin-top:0.2rem;">${I18n.t('wiz_title')}</h1>
            <p style="margin-top:0.35rem; max-width:62ch;">
              ${I18n.t('wiz_sub')}
            </p>
          </div>

          <ol class="wizard-steps" aria-label="${I18n.t('wiz_title')}">
            <li class="wizard-step ${this.step === 1 ? 'active' : this.step > 1 ? 'done' : ''}">
              <span class="mono">01</span> ${I18n.t('wiz_step_1')}
            </li>
            <li class="wizard-step ${this.step === 2 ? 'active' : this.step > 2 ? 'done' : ''}">
              <span class="mono">02</span> ${I18n.t('wiz_step_2')}
            </li>
            <li class="wizard-step ${this.step === 3 ? 'active' : ''}">
              <span class="mono">03</span> ${I18n.t('wiz_step_3')}
            </li>
          </ol>

          <div class="card">
            ${this.step === 1
              ? html`
                  <h2 style="margin-bottom:0.35rem;">${I18n.t('wiz_s1_title')}</h2>
                  <p style="font-size:0.89rem; margin-bottom:1.25rem;">
                    ${I18n.t('wiz_s1_sub')}
                  </p>

                  <div class="form-group">
                    <label class="form-label" for="wiz-photo-input">${I18n.t('wiz_photo_label')}</label>
                    <label class="dropzone" for="wiz-photo-input">
                      <div style="margin-bottom:0.45rem; color:var(--brand-primary);">${Icons.svg('camera', 28)}</div>
                      <div style="font-weight:600; font-size:0.92rem;">${I18n.t('wiz_photo_cta')}</div>
                      <div class="form-hint">${I18n.t('wiz_photo_hint')}</div>
                    </label>
                    <input id="wiz-photo-input" type="file" accept="image/*" capture="environment" multiple class="sr-only" />
                  </div>

                  ${this.photoPreviews.length > 0
                    ? html`
                        <div style="display:flex; gap:0.65rem; flex-wrap:wrap; margin-bottom:1rem;">
                          ${this.photoPreviews.map(
                            (src, idx) => html`
                              <div style="width:96px; height:76px; border:1px solid var(--border-hairline); border-radius:12px; overflow:hidden;">
                                <img src="${src}" alt="Foto adjunta ${idx + 1}" style="width:100%; height:100%; object-fit:cover;" />
                              </div>
                            `
                          )}
                        </div>
                      `
                    : ''}

                  <div style="margin-bottom:1.05rem; display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;">
                    <button type="button" class="btn btn-secondary btn-sm" id="wiz-voice-btn">
                      ${Icons.svg('mic', 16)}
                      <span>${I18n.t('wiz_voice_btn')}</span>
                    </button>
                    <span id="wiz-voice-status" class="form-hint"></span>
                  </div>

                  <div class="form-group">
                    <label class="form-label" for="wiz-type-select">${I18n.t('wiz_type_label')}</label>
                    <select id="wiz-type-select" class="form-control">
                      ${categories.map(
                        (cat) => html`
                          <option value="${cat.id}" ${!this.addingCustomType && this.form.category === cat.id ? 'selected' : ''}>
                            ${store.getCategoryName(cat.id)}
                          </option>
                        `
                      )}
                      <option value="__add_option__" ${this.addingCustomType ? 'selected' : ''}>
                        ${I18n.t('inc_cat_add')}
                      </option>
                    </select>
                  </div>

                  ${this.addingCustomType
                    ? html`
                        <div class="callout" style="margin-bottom:1rem; flex-direction:column; gap:0.55rem; border-color:var(--brand-primary);">
                          <label class="form-label" for="wiz-custom-type-input" style="margin-bottom:0;">
                            Escribe el nuevo tipo de aviso o incidencia que quieras agregar
                          </label>
                          <div style="display:flex; gap:0.55rem; width:100%; flex-wrap:wrap;">
                            <input
                              id="wiz-custom-type-input"
                              type="text"
                              class="form-control"
                              style="flex:1; min-width:210px;"
                              maxlength="55"
                              value="${this.customTypeDraft}"
                              placeholder="Ej. Cable suelto en fachada, Ruidos, Animal suelto..."
                            />
                            <button type="button" class="btn btn-primary btn-sm" id="wiz-save-custom-type-1">
                              ${Icons.svg('plus', 15)}
                              <span>Agregar opción</span>
                            </button>
                          </div>
                        </div>
                      `
                    : ''}

                  <div class="form-group">
                    <label class="form-label" for="wiz-title">${I18n.t('wiz_title_label')}</label>
                    <input id="wiz-title" type="text" class="form-control" required maxlength="180" value="${this.form.title}" placeholder="${I18n.t('wiz_title_ph')}" />
                  </div>

                  <div class="form-group">
                    <label class="form-label" for="wiz-desc">${I18n.t('wiz_desc_label')}</label>
                    <textarea id="wiz-desc" class="form-control" required maxlength="2000" placeholder="${I18n.t('wiz_desc_ph')}">${this.form.description}</textarea>
                  </div>

                  <div style="display:flex; justify-content:flex-end;">
                    <button type="button" class="btn btn-primary" id="wiz-next-1">
                      <span>${I18n.t('wiz_next_1')}</span>
                      ${Icons.svg('arrowRight', 16)}
                    </button>
                  </div>
                `
              : this.step === 2
                ? html`
                    <h2 style="margin-bottom:0.35rem;">${I18n.t('wiz_s2_title')}</h2>
                    <p style="font-size:0.89rem; margin-bottom:1rem;">
                      ${I18n.t('wiz_s2_sub')}
                    </p>

                    <div style="display:flex; gap:0.65rem; flex-wrap:wrap; align-items:center; margin-bottom:1rem;">
                      <button type="button" class="btn btn-secondary btn-sm" id="wiz-gps-btn">
                        ${Icons.svg('pin', 16)}
                        <span>${I18n.t('wiz_gps_btn')}</span>
                      </button>
                      <span class="tracking-pill">${this.form.lat.toFixed(4)}, ${this.form.lng.toFixed(4)}</span>
                    </div>

                    <div class="editorial-grid-2">
                      <div class="form-group">
                        <label class="form-label" for="wiz-street">${I18n.t('wiz_street_label')}</label>
                        <select id="wiz-street" class="form-control">
                          ${STREETS.map(
                            (s) => html`<option value="${s.name}" ${s.name === this.form.street ? 'selected' : ''}>${s.name}</option>`
                          )}
                        </select>
                      </div>
                      <div class="form-group">
                        <label class="form-label" for="wiz-number">${I18n.t('wiz_number_label')}</label>
                        <input id="wiz-number" type="text" class="form-control" value="${this.form.streetNumber}" placeholder="${I18n.t('wiz_number_ph')}" />
                      </div>
                    </div>

                    <div id="wiz-mini-map" class="map-box map-box-mini" style="margin-bottom:1.1rem;" aria-label="Mapa para marcar cualquier punto del pueblo"></div>

                    ${duplicates.length > 0
                      ? html`
                          <div class="callout callout-warning" style="margin-bottom:1.15rem; flex-direction:column;">
                            <div style="display:flex; align-items:center; gap:0.5rem; font-weight:700;">
                              ${Icons.svg('alert', 18)}
                              <span>Ya hay una incidencia abierta a ${duplicates[0].distanceMeters} metros</span>
                            </div>
                            <p style="font-size:0.85rem; margin:0;">
                              <strong>${duplicates[0].incident.trackingCode}:</strong> ${duplicates[0].incident.title} (${duplicates[0].incident.address})
                            </p>
                            <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
                              <button type="button" class="btn btn-accent btn-sm" data-join-dup="${duplicates[0].incident.id}">
                                ${Icons.svg('thumbsUp', 14)}
                                <span>Sumarme a esa incidencia (+1)</span>
                              </button>
                              <button type="button" class="btn btn-secondary btn-sm" data-view-dup="${duplicates[0].incident.id}">
                                Ver detalle
                              </button>
                            </div>
                          </div>
                        `
                      : ''}

                    <div style="display:flex; justify-content:space-between; gap:0.75rem;">
                      <button type="button" class="btn btn-secondary" id="wiz-back-2">${I18n.t('wiz_back')}</button>
                      <button type="button" class="btn btn-primary" id="wiz-next-2">
                        <span>${I18n.t('wiz_next_2')}</span>
                        ${Icons.svg('arrowRight', 16)}
                      </button>
                    </div>
                  `
                : html`
                    <h2 style="margin-bottom:0.35rem;">${I18n.t('wiz_s3_title')}</h2>
                    <p style="font-size:0.89rem; margin-bottom:1.2rem;">
                      ${I18n.t('wiz_s3_sub')}
                    </p>

                    <div class="form-group">
                      <span class="form-label">${I18n.t('wiz_type_label')}</span>
                      <div class="category-grid">
                        ${categories.map(
                          (cat) => html`
                            <button
                              type="button"
                              class="category-chip ${!this.addingCustomType && this.form.category === cat.id ? 'selected' : ''}"
                              data-wiz-cat="${cat.id}"
                            >
                              ${Icons.svg(cat.icon, 17)}
                              <span>${store.getCategoryName(cat.id)}</span>
                            </button>
                          `
                        )}
                        <button
                          type="button"
                          class="category-chip ${this.addingCustomType ? 'selected' : ''}"
                          id="wiz-add-cat-chip"
                          style="border-style:dashed;"
                        >
                          ${Icons.svg('plus', 17)}
                          <span>Agregar opción...</span>
                        </button>
                      </div>
                    </div>

                    ${this.addingCustomType
                      ? html`
                          <div class="callout" style="margin-bottom:1.1rem; flex-direction:column; gap:0.55rem; border-color:var(--brand-primary);">
                            <label class="form-label" for="wiz-custom-type-input-3" style="margin-bottom:0;">
                              Nuevo tipo de aviso personalizado
                            </label>
                            <div style="display:flex; gap:0.55rem; width:100%; flex-wrap:wrap;">
                              <input
                                id="wiz-custom-type-input-3"
                                type="text"
                                class="form-control"
                                style="flex:1; min-width:210px;"
                                maxlength="55"
                                value="${this.customTypeDraft}"
                                placeholder="Escribe aquí la opción de incidencia que quieras..."
                              />
                              <button type="button" class="btn btn-primary btn-sm" id="wiz-save-custom-type-3">
                                ${Icons.svg('check', 15)}
                                <span>Guardar opción</span>
                              </button>
                            </div>
                          </div>
                        `
                      : ''}

                    <div class="form-group">
                      <label class="form-label" for="wiz-urgency">${I18n.t('wiz_urgency_label')}</label>
                      <select id="wiz-urgency" class="form-control">
                        <option value="baja" ${this.form.urgency === 'baja' ? 'selected' : ''}>${I18n.t('urgency_baja')}</option>
                        <option value="media" ${this.form.urgency === 'media' ? 'selected' : ''}>${I18n.t('urgency_media')}</option>
                        <option value="alta" ${this.form.urgency === 'alta' ? 'selected' : ''}>${I18n.t('urgency_alta')}</option>
                        <option value="urgente" ${this.form.urgency === 'urgente' ? 'selected' : ''}>${I18n.t('urgency_urgente')}</option>
                      </select>
                    </div>

                    <div class="callout" style="margin-bottom:1.25rem; flex-direction:column; gap:0.3rem;">
                      <strong>${I18n.t('wiz_summary_label')}</strong>
                      <div>${this.form.title}</div>
                      <div class="form-hint">${this.form.street}${this.form.streetNumber ? `, ${this.form.streetNumber}` : ''}</div>
                    </div>

                    <div style="display:flex; justify-content:space-between; gap:0.75rem; flex-wrap:wrap;">
                      <button type="button" class="btn btn-secondary" id="wiz-back-3">${I18n.t('wiz_back')}</button>
                      <button type="button" class="btn btn-accent btn-lg" id="wiz-submit">
                        ${Icons.svg('check', 18)}
                        <span>${AuthService.canCreateIncident() ? I18n.t('wiz_submit') : I18n.t('wiz_submit_auth')}</span>
                      </button>
                    </div>
                  `}
          </div>
        </div>
      `
    );

    if (this.step === 1) {
      container.querySelector('#wiz-photo-input')?.addEventListener('change', async (ev) => {
        const files = Array.from(ev.target.files || []).slice(0, 2);
        for (const f of files) {
          try {
            const blob = await Helpers.compressImageToBlob(f, 960, 0.75);
            const preview = await Helpers.blobToDataURL(blob);
            this.photoBlobs.push(blob);
            this.photoPreviews.push(preview);
          } catch (err) {
            NotificationService.showToast('Error con la imagen', err.message, 'error');
          }
        }
        this.render(container, { onDone, onOpenIncident, onRequireAuth });
      });

      container.querySelector('#wiz-voice-btn')?.addEventListener('click', () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const statusEl = container.querySelector('#wiz-voice-status');
        if (!SpeechRecognition) {
          NotificationService.showToast('Dictado no disponible', 'Escribe unas palabras arriba para continuar.', 'warning');
          return;
        }
        const rec = new SpeechRecognition();
        rec.lang = 'es-ES';
        rec.interimResults = false;
        if (statusEl) statusEl.textContent = 'Escuchando... habla ahora.';
        rec.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          const titleInput = container.querySelector('#wiz-title');
          const descInput = container.querySelector('#wiz-desc');
          if (titleInput && !titleInput.value.trim()) titleInput.value = transcript.slice(0, 90);
          if (descInput) descInput.value = descInput.value ? `${descInput.value} ${transcript}` : transcript;
          this.form.category = Helpers.suggestCategoryFromText(transcript);
          if (statusEl) statusEl.textContent = 'Dictado transcrito.';
        };
        rec.onerror = () => {
          if (statusEl) statusEl.textContent = 'No se pudo escuchar el micrófono.';
        };
        rec.start();
      });

      container.querySelector('#wiz-type-select')?.addEventListener('change', (ev) => {
        this.form.title = container.querySelector('#wiz-title')?.value || this.form.title;
        this.form.description = container.querySelector('#wiz-desc')?.value || this.form.description;
        if (ev.target.value === '__add_option__') {
          this.addingCustomType = true;
        } else {
          this.addingCustomType = false;
          this.form.category = ev.target.value;
          this.form.categoryLockedByUser = true;
        }
        this.render(container, { onDone, onOpenIncident, onRequireAuth });
        if (this.addingCustomType) {
          container.querySelector('#wiz-custom-type-input')?.focus();
        }
      });

      container.querySelector('#wiz-custom-type-input')?.addEventListener('input', (ev) => {
        this.customTypeDraft = ev.target.value;
      });

      container.querySelector('#wiz-save-custom-type-1')?.addEventListener('click', () => {
        this.form.title = container.querySelector('#wiz-title')?.value || this.form.title;
        this.form.description = container.querySelector('#wiz-desc')?.value || this.form.description;
        try {
          const added = store.addCustomCategory(this.customTypeDraft);
          this.form.category = added.id;
          this.form.categoryLockedByUser = true;
          this.addingCustomType = false;
          this.customTypeDraft = '';
          NotificationService.showToast('Opción añadida', `Se ha agregado "${added.name}" a Tipo de aviso.`, 'success');
          this.render(container, { onDone, onOpenIncident, onRequireAuth });
        } catch (err) {
          NotificationService.showToast('Escribe una opción', err.message, 'warning');
        }
      });

      container.querySelector('#wiz-next-1')?.addEventListener('click', () => {
        const title = container.querySelector('#wiz-title')?.value.trim() || '';
        const desc = container.querySelector('#wiz-desc')?.value.trim() || '';
        if (this.addingCustomType && this.customTypeDraft.trim().length >= 2) {
          const added = store.addCustomCategory(this.customTypeDraft);
          this.form.category = added.id;
          this.form.categoryLockedByUser = true;
          this.addingCustomType = false;
          this.customTypeDraft = '';
        }
        if (title.length < 3 || desc.length < 5) {
          NotificationService.showToast('Faltan detalles', 'Escribe un título corto y una breve descripción.', 'warning');
          return;
        }
        this.form.title = title;
        this.form.description = desc;
        if (!this.form.categoryLockedByUser) {
          this.form.category = Helpers.suggestCategoryFromText(`${title} ${desc}`);
        }
        this.step = 2;
        this.render(container, { onDone, onOpenIncident, onRequireAuth });
      });
    }

    if (this.step === 2) {
      MapComponent.mount('wiz-mini-map', {
        interactive: true,
        onPickCoords: (lat, lng) => {
          this.form.lat = lat;
          this.form.lng = lng;
          this.render(container, { onDone, onOpenIncident, onRequireAuth });
        }
      });

      container.querySelector('#wiz-street')?.addEventListener('change', (ev) => {
        const found = STREETS.find((s) => s.name === ev.target.value);
        if (found) {
          this.form.street = found.name;
          this.form.lat = found.lat;
          this.form.lng = found.lng;
          this.render(container, { onDone, onOpenIncident, onRequireAuth });
        }
      });

      container.querySelector('#wiz-number')?.addEventListener('input', (ev) => {
        this.form.streetNumber = ev.target.value;
      });

      container.querySelector('#wiz-gps-btn')?.addEventListener('click', () => {
        if (!navigator.geolocation) {
          NotificationService.showToast('GPS no disponible', 'Marca el punto directamente en el mapa.', 'warning');
          return;
        }
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            this.form.lat = pos.coords.latitude;
            this.form.lng = pos.coords.longitude;
            this.render(container, { onDone, onOpenIncident, onRequireAuth });
          },
          () => NotificationService.showToast('Sin permiso GPS', 'Toca el lugar sobre el mapa.', 'warning')
        );
      });

      container.querySelector('[data-join-dup]')?.addEventListener('click', async (ev) => {
        const id = ev.currentTarget.dataset.joinDup;
        const ok = await IncidentService.toggleAdherence(id, onRequireAuth);
        if (ok !== null) {
          this.reset();
          onDone('incidents');
        }
      });

      container.querySelector('[data-view-dup]')?.addEventListener('click', (ev) => {
        onOpenIncident(ev.currentTarget.dataset.viewDup);
      });

      container.querySelector('#wiz-back-2')?.addEventListener('click', () => {
        this.step = 1;
        this.render(container, { onDone, onOpenIncident, onRequireAuth });
      });

      container.querySelector('#wiz-next-2')?.addEventListener('click', () => {
        this.step = 3;
        this.render(container, { onDone, onOpenIncident, onRequireAuth });
      });
    }

    if (this.step === 3) {
      container.querySelectorAll('[data-wiz-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.addingCustomType = false;
          this.form.category = btn.dataset.wizCat;
          this.form.categoryLockedByUser = true;
          this.render(container, { onDone, onOpenIncident, onRequireAuth });
        });
      });

      container.querySelector('#wiz-add-cat-chip')?.addEventListener('click', () => {
        this.addingCustomType = !this.addingCustomType;
        this.render(container, { onDone, onOpenIncident, onRequireAuth });
        if (this.addingCustomType) {
          container.querySelector('#wiz-custom-type-input-3')?.focus();
        }
      });

      container.querySelector('#wiz-custom-type-input-3')?.addEventListener('input', (ev) => {
        this.customTypeDraft = ev.target.value;
      });

      container.querySelector('#wiz-save-custom-type-3')?.addEventListener('click', () => {
        try {
          const added = store.addCustomCategory(this.customTypeDraft);
          this.form.category = added.id;
          this.form.categoryLockedByUser = true;
          this.addingCustomType = false;
          this.customTypeDraft = '';
          NotificationService.showToast('Opción añadida', `Se ha seleccionado "${added.name}".`, 'success');
          this.render(container, { onDone, onOpenIncident, onRequireAuth });
        } catch (err) {
          NotificationService.showToast('Escribe una opción', err.message, 'warning');
        }
      });

      container.querySelector('#wiz-urgency')?.addEventListener('change', (ev) => {
        this.form.urgency = ev.target.value;
      });

      container.querySelector('#wiz-back-3')?.addEventListener('click', () => {
        this.step = 2;
        this.render(container, { onDone, onOpenIncident, onRequireAuth });
      });

      container.querySelector('#wiz-submit')?.addEventListener('click', async (ev) => {
        if (this.addingCustomType && this.customTypeDraft.trim().length >= 2) {
          const added = store.addCustomCategory(this.customTypeDraft);
          this.form.category = added.id;
          this.form.categoryLockedByUser = true;
          this.addingCustomType = false;
          this.customTypeDraft = '';
        }
        if (!AuthService.canCreateIncident()) {
          if (onRequireAuth) onRequireAuth();
          return;
        }
        const btn = ev.currentTarget;
        btn.disabled = true;
        try {
          const address = this.form.streetNumber
            ? `${this.form.street}, ${this.form.streetNumber}`
            : this.form.street;
          await IncidentService.createIncident({ ...this.form, address }, this.photoBlobs);
          this.reset();
          onDone('incidents');
        } catch (err) {
          NotificationService.showToast('No se pudo enviar', err.message, 'error');
          btn.disabled = false;
        }
      });
    }
  }
};
