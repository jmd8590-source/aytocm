/**
 * Senderos y Caminos de Cumbres Mayores — Fuentes Oficiales y Contrastadas
 * (FADMES / FEDME, Ventana del Visitante - Junta de Andalucía, Diputación de Huelva y Ayuntamiento de Cumbres Mayores)
 */

import { html, renderHTML, sanitizeURL } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { I18n } from '../utils/i18n.js';
import { I18nContent } from '../utils/i18nContent.js';
import { store } from '../state/store.js';

function difficultyBadgeClass(diff) {
  if (diff === 'Baja') return 'trail-diff-baja';
  if (diff === 'Alta') return 'trail-diff-alta';
  return 'trail-diff-media';
}

export const TrailsView = {
  selectedDifficulty: 'Todas',

  render(container, { onReportTrail, onNavigate }) {
    const { trails, caravanArea } = store.getState();
    const localizedCaravan = I18nContent.caravan(caravanArea);
    const filtered =
      this.selectedDifficulty === 'Todas'
        ? trails
        : trails.filter((t) => t.difficulty === this.selectedDifficulty);

    const counts = {
      Todas: trails.length,
      Baja: trails.filter((t) => t.difficulty === 'Baja').length,
      Media: trails.filter((t) => t.difficulty === 'Media').length,
      Alta: trails.filter((t) => t.difficulty === 'Alta').length
    };

    renderHTML(
      container,
      html`
        <div class="bento-reveal" style="margin-bottom:1.35rem;">
          <p class="kicker">${I18n.t('trails_kicker')}</p>
          <h1 style="margin-top:0.2rem;">${I18n.t('trails_title')}</h1>
          <p style="max-width:70ch; margin-top:0.45rem;">
            ${I18n.t('trails_sub')}
          </p>
        </div>

        <!-- Filtro por nivel de dificultad -->
        <div
          class="card bento-reveal"
          style="--delay:35ms; padding:0.95rem 1.2rem; margin-bottom:1.35rem; display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap;"
        >
          <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;" role="group" aria-label="${I18n.t('trails_title')}">
            ${['Todas', 'Baja', 'Media', 'Alta'].map(
              (level) => html`
                <button
                  type="button"
                  class="trail-filter-pill ${this.selectedDifficulty === level ? 'active' : ''}"
                  data-trail-diff="${level}"
                >
                  <span>${level === 'Todas' ? I18n.t('trails_filter_all') : I18n.t('trails_filter_diff', { level: I18n.difficultyLabel(level) })}</span>
                  <strong class="mono">${counts[level]}</strong>
                </button>
              `
            )}
          </div>
          <div style="font-size:0.81rem; color:var(--text-muted); display:flex; align-items:center; gap:0.45rem;">
            ${Icons.svg('compass', 16)}
            <span>${I18n.t('trails_hint')}</span>
          </div>
        </div>

        <!-- Catálogo de Senderos y Caminos -->
        <div class="editorial-grid-2" style="margin-bottom:1.5rem;">
          ${filtered.map((rawTrail, idx) => {
            const trail = I18nContent.trail(rawTrail);
            return html`
              <article
                class="card bento-reveal heritage-photo-card trail-card"
                style="--delay:${idx * 50}ms; padding:0; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between;"
              >
                <div>
                  <div class="heritage-img-frame">
                    <img
                      src="${sanitizeURL(trail.photo)}"
                      alt="${trail.photoAlt || trail.name}"
                      loading="${idx < 2 ? 'eager' : 'lazy'}"
                    />
                    <div class="heritage-img-badges">
                      <span class="tracking-pill" style="background:rgba(255,253,249,0.94); color:#1D1B16;">
                        ${trail.code}
                      </span>
                      <span class="trail-diff-badge ${difficultyBadgeClass(rawTrail.difficulty)}">
                        ${I18n.t('trails_filter_diff', { level: I18n.difficultyLabel(rawTrail.difficulty) })}
                      </span>
                    </div>
                  </div>

                  <div style="padding:1.35rem 1.5rem 0.9rem;">
                    <p class="form-hint" style="margin-bottom:0.3rem;">${trail.source}</p>
                    <h2 style="font-size:1.26rem; margin-bottom:0.7rem; line-height:1.28;">${trail.name}</h2>

                    <div class="trail-specs-row">
                      <span class="trail-spec-chip">
                        ${Icons.svg('hiking', 14)}
                        <strong>${trail.distanceKm}</strong>
                      </span>
                      <span class="trail-spec-chip">
                        ${Icons.svg('clock', 14)}
                        <span>${trail.duration}</span>
                      </span>
                      <span class="trail-spec-chip">
                        <span>${I18n.t('trails_elevation', { gain: trail.elevationGain })}</span>
                      </span>
                      <span class="trail-spec-chip">
                        <span>${trail.format}</span>
                      </span>
                    </div>

                    <p class="trail-description-text">
                      ${trail.description}
                    </p>
                  </div>
                </div>

                <div
                  style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; padding:0.95rem 1.5rem 1.25rem; border-top:1px solid var(--border-hairline);"
                >
                  <span style="font-size:0.79rem; color:var(--text-muted); display:inline-flex; align-items:center; gap:0.35rem;">
                    ${Icons.svg('pin', 14)}
                    <span>${I18n.t('trails_start', { point: trail.startPoint })}</span>
                  </span>
                  <button type="button" class="btn btn-secondary btn-sm" data-report-trail="${trail.id}">
                    ${Icons.svg('plus', 14)}
                    <span>${I18n.t('hero_cta_primary')}</span>
                  </button>
                </div>
              </article>
            `;
          })}
        </div>

        <!-- Recordatorio para senderistas y visitantes en autocaravana o que busquen casa -->
        <section class="card caravan-highlight-card bento-reveal" style="--delay:180ms;">
          <div class="caravan-highlight-inner">
            <div style="display:flex; gap:1rem; align-items:flex-start;">
              <div class="caravan-icon-badge" aria-hidden="true">
                ${Icons.svg('caravan', 24)}
              </div>
              <div>
                <p class="kicker" style="color:var(--brand-primary); margin-bottom:0.2rem;">${I18n.t('trails_caravan_kicker')}</p>
                <h2 style="font-size:1.22rem; margin-bottom:0.35rem;">
                  ${I18n.t('trails_caravan_title')}
                </h2>
                <p style="font-size:0.89rem; max-width:74ch;">
                  ${I18n.t('trails_caravan_desc', { name: localizedCaravan.name, road: localizedCaravan.accessRoad })}
                </p>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="trails-go-rentals">
              ${Icons.svg('key', 15)}
              <span>${I18n.t('trails_caravan_cta')}</span>
            </button>
          </div>
        </section>
      `
    );

    container.querySelectorAll('[data-trail-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedDifficulty = btn.dataset.trailDiff;
        this.render(container, { onReportTrail, onNavigate });
      });
    });

    container.querySelectorAll('[data-report-trail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const trail = trails.find((t) => t.id === btn.dataset.reportTrail);
        if (trail && onReportTrail) onReportTrail(trail);
      });
    });

    container.querySelector('#trails-go-rentals')?.addEventListener('click', () => {
      if (onNavigate) onNavigate('rentals');
    });
  }
};
