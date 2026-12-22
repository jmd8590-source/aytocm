/**
 * Cultura, Gastronomía y Tradiciones de Cumbres Mayores
 * Real photography of Jamón Ibérico DOP Jabugo, Dehesa Iberian pigs, Corpus Christi & Castle Menhires
 */

import { html, renderHTML, sanitizeURL } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { I18n } from '../utils/i18n.js';
import { I18nContent } from '../utils/i18nContent.js';
import { CULTURE_PILLARS, LOCAL_FESTIVALS } from '../state/seedData.js';

export const CultureView = {
  selectedSeason: 'all',

  render(container, { onNavigate }) {
    const filteredFestivals =
      this.selectedSeason === 'all'
        ? LOCAL_FESTIVALS
        : LOCAL_FESTIVALS.filter((f) => f.season === this.selectedSeason);

    const seasons = [
      { id: 'all', label: I18n.t('festivals_filter_all', { count: LOCAL_FESTIVALS.length }) },
      { id: 'invierno', label: I18n.t('festivals_filter_invierno') },
      { id: 'primavera', label: I18n.t('festivals_filter_primavera') },
      { id: 'verano', label: I18n.t('festivals_filter_verano') },
      { id: 'otono', label: I18n.t('festivals_filter_otono') }
    ];

    renderHTML(
      container,
      html`
        <div class="bento-reveal" style="margin-bottom:1.6rem;">
          <p class="kicker">${I18n.t('culture_kicker')}</p>
          <h1 style="margin-top:0.2rem;">${I18n.t('culture_title')}</h1>
          <p style="max-width:66ch; margin-top:0.45rem;">
            ${I18n.t('culture_sub')}
          </p>
        </div>

        <div style="display:flex; flex-direction:column; gap:1.35rem;">
          ${CULTURE_PILLARS.map((rawItem, idx) => {
            const item = I18nContent.culture(rawItem);
            return html`
              <article class="card bento-reveal culture-feature-card" style="--delay:${idx * 70}ms; padding:0; overflow:hidden;">
                <div class="culture-feature-grid">
                  <div class="culture-feature-media">
                    <img src="${sanitizeURL(item.photo)}" alt="${item.title}" loading="${idx === 0 ? 'eager' : 'lazy'}" />
                    <span class="culture-media-badge">${item.badge}</span>
                  </div>

                  <div style="padding:1.6rem 1.75rem; display:flex; flex-direction:column; justify-content:space-between; gap:1rem;">
                    <div>
                      <p class="kicker" style="margin-bottom:0.35rem;">${item.kicker}</p>
                      <h2 style="margin-bottom:0.65rem;">${item.title}</h2>
                      <p style="font-size:0.95rem; margin-bottom:1rem;">${item.description}</p>

                      <ul style="list-style:none; display:flex; flex-direction:column; gap:0.6rem;">
                        ${item.highlights.map(
                          (h) => html`
                            <li style="display:flex; align-items:flex-start; gap:0.55rem; font-size:0.88rem; color:var(--text-secondary);">
                              <span style="color:var(--brand-primary); margin-top:2px; flex-shrink:0;">${Icons.svg('check', 16)}</span>
                              <span>${h}</span>
                            </li>
                          `
                        )}
                      </ul>
                    </div>

                    ${item.secondaryPhoto
                      ? html`
                          <div style="display:flex; align-items:center; gap:0.85rem; padding-top:0.85rem; border-top:1px solid var(--border-hairline);">
                            <img
                              src="${sanitizeURL(item.secondaryPhoto)}"
                              alt="${I18n.t('culture_montanera_alt')}"
                              loading="lazy"
                              style="width:76px; height:54px; object-fit:cover; border-radius:10px; border:1px solid var(--border-hairline);"
                            />
                            <span class="form-hint">
                              ${I18n.t('culture_montanera')}
                            </span>
                          </div>
                        `
                      : ''}
                  </div>
                </div>
              </article>
            `;
          })}
        </div>

        <!-- Calendario ampliado de Fiestas y Tradiciones contrastadas -->
        <section id="fiestas-y-tradiciones" class="bento-reveal" style="--delay:160ms; margin-top:2.25rem;" aria-labelledby="festivals-heading">
          <div style="display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:1rem; margin-bottom:1rem;">
            <div>
              <p class="kicker">${I18n.t('festivals_kicker')}</p>
              <h2 id="festivals-heading" style="margin-top:0.18rem;">${I18n.t('festivals_title')}</h2>
              <p style="max-width:68ch; font-size:0.92rem; margin-top:0.35rem;">
                ${I18n.t('festivals_sub')}
              </p>
            </div>
          </div>

          <div class="festival-filter-bar" role="group" aria-label="${I18n.t('festivals_title')}">
            ${seasons.map(
              (s) => html`
                <button
                  type="button"
                  class="btn btn-sm btn-pill ${this.selectedSeason === s.id ? 'btn-primary' : 'btn-secondary'}"
                  data-fest-season="${s.id}"
                  aria-pressed="${this.selectedSeason === s.id ? 'true' : 'false'}"
                >
                  ${s.label}
                </button>
              `
            )}
          </div>

          <div class="festivals-grid">
            ${filteredFestivals.map((rawF) => {
              const f = I18nContent.festival(rawF);
              return html`
                <article class="card festival-card">
                  <div class="festival-img-frame">
                    <img src="${sanitizeURL(f.photo)}" alt="${f.photoNote}" loading="lazy" />
                    <div class="festival-img-badges">
                      <span class="festival-month-pill">${f.monthBadge}</span>
                    </div>
                  </div>

                  <div class="festival-card-body">
                    <div>
                      <p class="kicker" style="font-size:0.66rem; margin-bottom:0.2rem;">${f.dateLabel}</p>
                      <h3 style="font-size:1.12rem; margin-bottom:0.45rem;">${f.title}</h3>
                      <p style="font-size:0.87rem; line-height:1.55; margin-bottom:0.55rem;">${f.summary}</p>
                      <p style="font-size:0.83rem; line-height:1.5; color:var(--text-muted);">${f.detail}</p>
                    </div>

                    <div class="festival-card-foot">
                      <span class="festival-photo-note">${f.photoNote}</span>
                      <span class="festival-source-line">${I18n.t('festivals_source_prefix')} ${f.source}</span>
                    </div>
                  </div>
                </article>
              `;
            })}
          </div>
        </section>

        <div class="card bento-reveal" style="--delay:240ms; margin-top:1.5rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1rem;">
          <div>
            <h3 style="margin-bottom:0.2rem;">${I18n.t('culture_cta_title')}</h3>
            <p style="font-size:0.88rem;">${I18n.t('culture_cta_desc')}</p>
          </div>
          <button type="button" class="btn btn-primary" id="culture-go-heritage">
            <span>${I18n.t('culture_cta_btn')}</span>
            ${Icons.svg('arrowRight', 16)}
          </button>
        </div>
      `
    );

    container.querySelectorAll('[data-fest-season]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedSeason = btn.dataset.festSeason;
        this.render(container, { onNavigate });
      });
    });

    container.querySelector('#culture-go-heritage')?.addEventListener('click', () => onNavigate('heritage'));
  }
};
