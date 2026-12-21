/**
 * Avisos del Pueblo — Tactile Bento Cards with 3-Step Progress & Native Detail Modal
 */

import { html, renderHTML, sanitizeURL } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { I18n } from '../utils/i18n.js';
import { Helpers } from '../utils/helpers.js';
import { store } from '../state/store.js';
import { AuthService } from '../services/authService.js';
import { IncidentService } from '../services/incidentService.js';
import { NotificationService } from '../services/notificationService.js';
import { renderProgressBars, humanStatusLabel } from './homeView.js';

export const IncidentsView = {
  filters: { search: '', status: 'all', category: 'all' },

  render(container, { onOpenIncident, onRequireAuth, onAddCustomIncident }) {
    const { incidents, categories } = store.getState();

    // Ensure any custom category present on remote incidents also appears in the dropdown
    const knownIds = new Set(categories.map((c) => c.id));
    const dynamicExtras = [];
    for (const inc of incidents) {
      if (inc.category && !knownIds.has(inc.category)) {
        knownIds.add(inc.category);
        dynamicExtras.push({ id: inc.category, name: inc.category });
      }
    }
    const allCategories = [...categories, ...dynamicExtras].map((c) => ({
      ...c,
      name: c.isCustom ? c.name : store.getCategoryName(c.id)
    }));
    const q = this.filters.search.trim().toLowerCase();
    const filtered = incidents.filter((inc) => {
      if (this.filters.status !== 'all' && inc.status !== this.filters.status) return false;
      if (this.filters.category !== 'all' && inc.category !== this.filters.category) return false;
      if (q) {
        const hay = `${inc.title} ${inc.description} ${inc.address} ${inc.trackingCode}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    renderHTML(
      container,
      html`
        <div class="bento-reveal" style="margin-bottom:1.35rem;">
          <p class="kicker">${I18n.t('inc_kicker')}</p>
          <h1 style="margin-top:0.2rem;">${I18n.t('inc_title', { count: filtered.length })}</h1>
          <p style="max-width:60ch; margin-top:0.35rem;">
            ${I18n.t('inc_sub')}
          </p>
        </div>

        <div class="card bento-reveal" style="--delay:60ms; margin-bottom:1.35rem;">
          <div class="editorial-grid-3">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="inc-filter-search">${I18n.t('inc_search_label')}</label>
              <input id="inc-filter-search" type="search" class="form-control" value="${this.filters.search}" placeholder="${I18n.t('inc_search_ph')}" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="inc-filter-status">${I18n.t('inc_status_label')}</label>
              <select id="inc-filter-status" class="form-control">
                <option value="all" ${this.filters.status === 'all' ? 'selected' : ''}>${I18n.t('inc_status_all')}</option>
                <option value="recibida" ${this.filters.status === 'recibida' ? 'selected' : ''}>${humanStatusLabel('recibida')}</option>
                <option value="asignada" ${this.filters.status === 'asignada' ? 'selected' : ''}>${humanStatusLabel('asignada')}</option>
                <option value="en_proceso" ${this.filters.status === 'en_proceso' ? 'selected' : ''}>${humanStatusLabel('en_proceso')}</option>
                <option value="resuelta" ${this.filters.status === 'resuelta' ? 'selected' : ''}>${humanStatusLabel('resuelta')}</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="inc-filter-cat">${I18n.t('inc_cat_label')}</label>
              <select id="inc-filter-cat" class="form-control">
                <option value="all" ${this.filters.category === 'all' ? 'selected' : ''}>${I18n.t('inc_cat_all')}</option>
                ${allCategories.map(
                  (c) => html`<option value="${c.id}" ${this.filters.category === c.id ? 'selected' : ''}>${c.name}</option>`
                )}
                <option value="__add_option__">${I18n.t('inc_cat_add')}</option>
              </select>
            </div>
          </div>
        </div>

        ${filtered.length === 0
          ? html`<div class="card"><p>${I18n.t('inc_empty')}</p></div>`
          : html`
              <div class="editorial-grid-2">
                ${filtered.map(
                  (inc, idx) => html`
                    <article class="card bento-reveal" style="--delay:${Math.min(idx * 45, 220)}ms; display:flex; flex-direction:column; justify-content:space-between;">
                      <div>
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.65rem;">
                          <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
                            <span class="tracking-pill">${inc.trackingCode}</span>
                            <span class="trail-spec-chip" style="padding:0.18rem 0.55rem; font-size:0.73rem;">
                              ${store.getCategoryName(inc.category)}
                            </span>
                          </div>
                          <span class="badge badge-${inc.status}">${humanStatusLabel(inc.status)}</span>
                        </div>
                        <button
                          type="button"
                          data-inc-id="${inc.id}"
                          style="background:none; border:none; padding:0; text-align:left; width:100%;"
                        >
                          <h2 style="font-size:1.2rem; margin-bottom:0.35rem;">${inc.title}</h2>
                          <p style="font-size:0.88rem;">${inc.description}</p>
                        </button>
                      </div>

                      <div style="margin-top:0.5rem;">
                        ${renderProgressBars(inc.status)}
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap; padding-top:0.75rem; border-top:1px solid var(--border-hairline); font-size:0.8rem; color:var(--text-muted);">
                          <span>${inc.address} · ${Helpers.getRelativeTime(inc.createdAt)}</span>
                          <div style="display:flex; gap:0.45rem;">
                            <button type="button" class="btn btn-secondary btn-sm" data-inc-support="${inc.id}">
                              ${I18n.t('support_plus_one')} <strong class="mono">${inc.adherentsCount || 1}</strong>
                            </button>
                            <button type="button" class="btn btn-ghost btn-sm" data-inc-id="${inc.id}">
                              ${I18n.t('inc_open_card')}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  `
                )}
              </div>
            `}
      `
    );

    container.querySelector('#inc-filter-search')?.addEventListener('input', (e) => {
      this.filters.search = e.target.value;
      this.render(container, { onOpenIncident, onRequireAuth, onAddCustomIncident });
    });
    container.querySelector('#inc-filter-status')?.addEventListener('change', (e) => {
      this.filters.status = e.target.value;
      this.render(container, { onOpenIncident, onRequireAuth, onAddCustomIncident });
    });
    container.querySelector('#inc-filter-cat')?.addEventListener('change', (e) => {
      if (e.target.value === '__add_option__') {
        e.target.value = this.filters.category;
        this.openAddOptionModal(document.getElementById('app-dialog'), {
          onSavedOnly: (newCat) => {
            this.filters.category = 'all';
            NotificationService.showToast('Opción añadida', `"${newCat.name}" ya está disponible en Tipo de aviso.`, 'success');
            this.render(container, { onOpenIncident, onRequireAuth, onAddCustomIncident });
          },
          onCreateWithNewCat: (newCat) => {
            if (onAddCustomIncident) onAddCustomIncident(newCat);
          }
        });
        return;
      }
      this.filters.category = e.target.value;
      this.render(container, { onOpenIncident, onRequireAuth, onAddCustomIncident });
    });
    container.querySelectorAll('[data-inc-id]').forEach((btn) => {
      btn.addEventListener('click', () => onOpenIncident(btn.dataset.incId));
    });
    container.querySelectorAll('[data-inc-support]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const ok = await IncidentService.toggleAdherence(btn.dataset.incSupport, onRequireAuth);
        if (ok !== null) this.render(container, { onOpenIncident, onRequireAuth, onAddCustomIncident });
      });
    });
  },

  openAddOptionModal(dialogEl, { onSavedOnly, onCreateWithNewCat }) {
    if (!dialogEl) return;
    renderHTML(
      dialogEl,
      html`
        <div class="dialog-inner">
          <div class="dialog-header">
            <div>
              <p class="kicker">PERSONALIZAR TIPO DE AVISO</p>
              <h2 style="font-size:1.25rem; margin-top:0.15rem;">Agregar opción de incidencia</h2>
            </div>
            <button type="button" class="topbar-control-btn" id="close-add-opt-dlg" aria-label="Cerrar">
              ${Icons.svg('close', 16)}
            </button>
          </div>
          <form id="add-custom-cat-form" class="dialog-body" style="display:flex; flex-direction:column; gap:1rem;">
            <p style="font-size:0.9rem;">
              Añade cualquier tipo de aviso o incidencia que no aparezca en el listado habitual para poder seleccionarlo y comunicarlo al Ayuntamiento.
            </p>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="custom-cat-modal-input">Nombre del nuevo tipo de aviso / incidencia *</label>
              <input
                id="custom-cat-modal-input"
                type="text"
                class="form-control"
                required
                minlength="2"
                maxlength="55"
                placeholder="Ej. Cable suelto en fachada, Ruidos nocturnos, Plaga en árboles..."
              />
            </div>
            <div style="display:flex; justify-content:flex-end; gap:0.6rem; flex-wrap:wrap; margin-top:0.35rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="save-cat-only-btn">
                Solo guardar opción en el menú
              </button>
              <button type="submit" class="btn btn-primary btn-sm">
                ${Icons.svg('plus', 15)}
                <span>Agregar y registrar esta incidencia</span>
              </button>
            </div>
          </form>
        </div>
      `
    );

    dialogEl.querySelector('#close-add-opt-dlg')?.addEventListener('click', () => dialogEl.close());
    const inputEl = dialogEl.querySelector('#custom-cat-modal-input');

    dialogEl.querySelector('#save-cat-only-btn')?.addEventListener('click', () => {
      try {
        const added = store.addCustomCategory(inputEl?.value || '');
        dialogEl.close();
        if (onSavedOnly) onSavedOnly(added);
      } catch (err) {
        NotificationService.showToast('Escribe una opción', err.message, 'warning');
      }
    });

    dialogEl.querySelector('#add-custom-cat-form')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      try {
        const added = store.addCustomCategory(inputEl?.value || '');
        dialogEl.close();
        if (onCreateWithNewCat) onCreateWithNewCat(added);
      } catch (err) {
        NotificationService.showToast('Escribe una opción', err.message, 'warning');
      }
    });

    if (!dialogEl.open) dialogEl.showModal();
    setTimeout(() => inputEl?.focus(), 40);
  },

  openDetailModal(incidentId, dialogEl, { onRefresh, onRequireAuth }) {
    const inc = store.getState().incidents.find((i) => i.id === incidentId);
    if (!inc || !dialogEl) return;

    const user = AuthService.getCurrentUser();
    const isStaff = AuthService.isStaff();
    const hasJoined = Boolean(user && Array.isArray(inc.adherentUserIds) && inc.adherentUserIds.includes(user.uid));
    const hasBeforeAfter = inc.images?.length > 0 && inc.resolutionImages?.length > 0;
    const beforeImg = sanitizeURL(inc.images?.[0] || '');
    const afterImg = sanitizeURL(inc.resolutionImages?.[0] || '');

    renderHTML(
      dialogEl,
      html`
        <div class="dialog-inner">
          <div class="dialog-header">
            <div>
              <span class="tracking-pill">${inc.trackingCode}</span>
              <h2 style="font-size:1.25rem; margin-top:0.35rem;">${inc.title}</h2>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" id="dlg-close-top" aria-label="Cerrar detalle">
              ${Icons.svg('close', 18)}
            </button>
          </div>

          <div class="dialog-body">
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.85rem;">
              <span class="badge badge-${inc.status}">${humanStatusLabel(inc.status)}</span>
              <span class="badge badge-cerrada">${inc.address}</span>
            </div>

            ${renderProgressBars(inc.status)}

            <p style="margin-bottom:0.85rem; color:var(--text-primary);">${inc.description}</p>
            <p class="form-hint" style="margin-bottom:1.25rem;">
              ${I18n.t('inc_reported_by', { name: inc.citizenName || '—', date: Helpers.formatDate(inc.createdAt) })}
            </p>

            ${hasBeforeAfter
              ? html`
                  <div style="margin-bottom:1.25rem;">
                    <p class="kicker" style="margin-bottom:0.5rem;">${I18n.t('inc_ba_kicker')}</p>
                    <div class="ba-slider" id="modal-ba-slider" style="--ba-pos:50%;">
                      <img class="ba-layer" src="${beforeImg}" alt="${I18n.t('inc_ba_before')}" />
                      <div class="ba-after-wrap">
                        <img class="ba-layer" src="${afterImg}" alt="${I18n.t('inc_ba_after')}" />
                      </div>
                      <span class="ba-tag ba-tag-before">${I18n.t('inc_ba_before')}</span>
                      <span class="ba-tag ba-tag-after">${I18n.t('inc_ba_after')}</span>
                      <div class="ba-divider"><div class="ba-handle">${Icons.svg('sliders', 14)}</div></div>
                      <input type="range" min="5" max="95" value="50" class="ba-range" id="modal-ba-range" aria-label="${I18n.t('inc_ba_kicker')}" />
                    </div>
                  </div>
                `
              : beforeImg
                ? html`
                    <div style="margin-bottom:1.25rem; border:1px solid var(--border-hairline); border-radius:14px; overflow:hidden;">
                      <img src="${beforeImg}" alt="${inc.title}" loading="lazy" style="width:100%; max-height:280px; object-fit:cover;" />
                    </div>
                  `
                : ''}

            ${inc.resolutionNotes
              ? html`
                  <div class="callout callout-success" style="margin-bottom:1.25rem;">
                    ${Icons.svg('check', 18)}
                    <div>
                      <strong>${I18n.t('inc_note_label')}</strong>
                      <div>${inc.resolutionNotes}</div>
                    </div>
                  </div>
                `
              : ''}

            <div style="margin-bottom:1.25rem;">
              <p class="kicker" style="margin-bottom:0.75rem;">${I18n.t('inc_history_kicker')}</p>
              <ol class="timeline">
                ${(inc.history || []).map(
                  (h) => html`
                    <li class="timeline-item">
                      <div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">
                        <span class="badge badge-${h.status}">${humanStatusLabel(h.status)}</span>
                        <span class="mono" style="font-size:0.74rem; color:var(--text-muted);">${Helpers.formatDate(h.timestamp)}</span>
                      </div>
                      <p style="font-size:0.85rem; margin-top:0.25rem;">${h.comment}</p>
                    </li>
                  `
                )}
              </ol>
            </div>

            ${isStaff
              ? html`
                  <form id="staff-status-form" style="padding-top:1rem; border-top:1px solid var(--border-hairline);">
                    <p class="kicker" style="margin-bottom:0.65rem;">${I18n.t('inc_staff_kicker')}</p>
                    <div class="form-group">
                      <label class="form-label" for="staff-new-status">${I18n.t('inc_staff_status')}</label>
                      <select id="staff-new-status" name="status" class="form-control">
                        ${['recibida', 'en_revision', 'asignada', 'en_proceso', 'resuelta', 'cerrada'].map(
                          (st) => html`<option value="${st}" ${inc.status === st ? 'selected' : ''}>${humanStatusLabel(st)}</option>`
                        )}
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="staff-notes">${I18n.t('inc_staff_notes')}</label>
                      <textarea id="staff-notes" name="notes" class="form-control" placeholder="${I18n.t('inc_staff_notes_ph')}">${inc.resolutionNotes || ''}</textarea>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="staff-res-photo">${I18n.t('inc_staff_photo')}</label>
                      <input id="staff-res-photo" type="file" accept="image/*" class="form-control" />
                    </div>
                    <button type="submit" class="btn btn-primary btn-sm">${I18n.t('inc_staff_save')}</button>
                  </form>
                `
              : ''}
          </div>

          <div class="dialog-footer">
            <button type="button" class="btn btn-secondary btn-sm" id="dlg-join-btn">
              ${Icons.svg('thumbsUp', 14)}
              <span>${hasJoined ? I18n.t('support_joined') : I18n.t('support_plus_one')} (${inc.adherentsCount || 1})</span>
            </button>
            <a
              class="btn btn-secondary btn-sm"
              target="_blank"
              rel="noopener noreferrer"
              href="https://wa.me/?text=${encodeURIComponent(`Aviso ${inc.trackingCode} en Cumbres Mayores: ${inc.title} (${inc.address})`)}"
            >
              ${Icons.svg('share', 14)}
              <span>${I18n.t('inc_share_wa')}</span>
            </a>
            <button type="button" class="btn btn-primary btn-sm" id="dlg-close-bottom">${I18n.t('inc_close')}</button>
          </div>
        </div>
      `
    );

    const close = () => dialogEl.close();
    dialogEl.querySelector('#dlg-close-top')?.addEventListener('click', close);
    dialogEl.querySelector('#dlg-close-bottom')?.addEventListener('click', close);

    const slider = dialogEl.querySelector('#modal-ba-slider');
    const range = dialogEl.querySelector('#modal-ba-range');
    if (slider && range) {
      range.addEventListener('input', () => slider.style.setProperty('--ba-pos', `${range.value}%`));
    }

    dialogEl.querySelector('#dlg-join-btn')?.addEventListener('click', async () => {
      const ok = await IncidentService.toggleAdherence(inc.id, () => {
        close();
        if (onRequireAuth) onRequireAuth();
      });
      if (ok !== null) {
        this.openDetailModal(inc.id, dialogEl, { onRefresh, onRequireAuth });
        onRefresh();
      }
    });

    dialogEl.querySelector('#staff-status-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.currentTarget);
      const fileInput = dialogEl.querySelector('#staff-res-photo');
      let blob = null;
      if (fileInput?.files?.[0]) {
        blob = await Helpers.compressImageToBlob(fileInput.files[0]);
      }
      try {
        await IncidentService.updateStatus(inc.id, String(fd.get('status')), String(fd.get('notes') || ''), blob);
        close();
        onRefresh();
      } catch (err) {
        NotificationService.showToast('Error al actualizar', err.message, 'error');
      }
    });

    if (!dialogEl.open) dialogEl.showModal();
  }
};
