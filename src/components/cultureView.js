/**
 * Cultura, Gastronomía y Tradiciones de Cumbres Mayores
 * Real photography of Jamón Ibérico DOP Jabugo, Dehesa Iberian pigs, Corpus Christi & Castle Menhires
 */

import { html, renderHTML, sanitizeURL } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { CULTURE_PILLARS } from '../state/seedData.js';

export const CultureView = {
  render(container, { onNavigate }) {
    renderHTML(
      container,
      html`
        <div class="bento-reveal" style="margin-bottom:1.6rem;">
          <p class="kicker">IDENTIDAD SERRANA · SABORES Y RAÍCES</p>
          <h1 style="margin-top:0.2rem;">Cultura, gastronomía y tradiciones de Cumbres Mayores</h1>
          <p style="max-width:66ch; margin-top:0.45rem;">
            A 635 metros de altitud, entre encinares centenarios del Parque Natural Sierra de Aracena y Picos de Aroche, Cumbres Mayores une una tradición chacinera reconocida en todo el mundo con cuatro milenios de patrimonio vivo.
          </p>
        </div>

        <div style="display:flex; flex-direction:column; gap:1.35rem;">
          ${CULTURE_PILLARS.map(
            (item, idx) => html`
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
                              alt="Cerdo ibérico en montanera"
                              loading="lazy"
                              style="width:76px; height:54px; object-fit:cover; border-radius:10px; border:1px solid var(--border-hairline);"
                            />
                            <span class="form-hint">
                              Montanera en la dehesa serrana: bellota de encina y alcornoque y curación natural al aire frío de las Cumbres.
                            </span>
                          </div>
                        `
                      : ''}
                  </div>
                </div>
              </article>
            `
          )}
        </div>

        <div class="card bento-reveal" style="--delay:240ms; margin-top:1.35rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1rem;">
          <div>
            <h3 style="margin-bottom:0.2rem;">¿Quieres recorrer sus monumentos uno a uno?</h3>
            <p style="font-size:0.88rem;">Explora el Paseo Patrimonial con fotografías reales y ubicación de cada parada histórica.</p>
          </div>
          <button type="button" class="btn btn-primary" id="culture-go-heritage">
            <span>Abrir Paseo Patrimonial</span>
            ${Icons.svg('arrowRight', 16)}
          </button>
        </div>
      `
    );

    container.querySelector('#culture-go-heritage')?.addEventListener('click', () => onNavigate('heritage'));
  }
};
