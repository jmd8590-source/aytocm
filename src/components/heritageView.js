/**
 * Paseo Patrimonial de Cumbres Mayores — 100% Real Photographs of Every Monument
 */

import { html, renderHTML, sanitizeURL } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { store } from '../state/store.js';

export const HeritageView = {
  render(container, { onReportHeritage }) {
    const sites = store.getState().heritage;

    renderHTML(
      container,
      html`
        <div class="bento-reveal" style="margin-bottom:1.5rem;">
          <p class="kicker">FOTOGRAFÍA Y LEGADO REAL · CUMBRES MAYORES</p>
          <h1 style="margin-top:0.2rem;">Paseo Patrimonial</h1>
          <p style="max-width:66ch; margin-top:0.45rem;">
            Recorre los monumentos reales de Cumbres Mayores: desde el crómlech prehistórico dentro del Castillo de Sancho IV hasta San Miguel Arcángel, las ermitas serranas, la portada gótica de las Clarisas y la Fuente-Cruz del Altozano.
          </p>
        </div>

        <div class="editorial-grid-2">
          ${sites.map(
            (site, idx) => html`
              <article
                class="card bento-reveal heritage-photo-card"
                style="--delay:${idx * 55}ms; padding:0; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between;"
              >
                <div>
                  <div class="heritage-img-frame">
                    <img
                      src="${sanitizeURL(site.photo)}"
                      alt="${site.photoCredit || site.name}"
                      loading="${idx < 2 ? 'eager' : 'lazy'}"
                    />
                    <div class="heritage-img-badges">
                      <span class="tracking-pill" style="background:rgba(255,253,249,0.92); color:#1D1B16;">Parada 0${idx + 1}</span>
                      <span class="badge ${site.status === 'good' ? 'badge-resuelta' : 'badge-en_revision'}">
                        ${site.status === 'good' ? 'Buen estado' : 'En revisión'}
                      </span>
                    </div>
                  </div>

                  <div style="padding:1.35rem 1.5rem 0.75rem;">
                    <p class="form-hint" style="margin-bottom:0.3rem;">${site.period}</p>
                    <h2 style="font-size:1.3rem; margin-bottom:0.55rem;">${site.name}</h2>
                    <p style="font-size:0.9rem; margin-bottom:0.85rem;">${site.summary}</p>
                    <div class="callout" style="padding:0.75rem 0.95rem; font-size:0.83rem;">
                      ${Icons.svg('castle', 17)}
                      <span><strong>Singularidad:</strong> ${site.fact}</span>
                    </div>
                  </div>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; padding:0.95rem 1.5rem 1.25rem; border-top:1px solid var(--border-hairline); margin-top:0.5rem;">
                  <span style="font-size:0.79rem; color:var(--text-muted);">${site.conservation}</span>
                  <button type="button" class="btn btn-secondary btn-sm" data-heritage-report="${site.id}">
                    ${Icons.svg('plus', 15)}
                    <span>Avisar de incidencia aquí</span>
                  </button>
                </div>
              </article>
            `
          )}
        </div>
      `
    );

    container.querySelectorAll('[data-heritage-report]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const site = sites.find((s) => s.id === btn.dataset.heritageReport);
        if (site) onReportHeritage(site);
      });
    });
  }
};
