/**
 * Bandos y Guía del Pueblo — Con fotografía real de la Casa Consistorial y tejados de Cumbres Mayores
 */

import { html, renderHTML } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { store } from '../state/store.js';

export const VillageView = {
  render(container, { onNavigate }) {
    const { notices, localServices, municipality, caravanArea } = store.getState();

    renderHTML(
      container,
      html`
        <div class="bento-reveal" style="margin-bottom:1.5rem;">
          <p class="kicker">VIDA MUNICIPAL · ${municipality.postalCode} CUMBRES MAYORES</p>
          <h1 style="margin-top:0.2rem;">Bandos, avisos y servicios del pueblo</h1>
          <p style="max-width:64ch; margin-top:0.45rem;">
            Información cotidiana para todos los vecinos de Cumbres Mayores: bandos municipales, horarios de atención en Plaza de España y servicios comarcales.
          </p>
        </div>

        <div class="card bento-reveal" style="--delay:40ms; padding:0; overflow:hidden; margin-bottom:1.35rem;">
          <div class="culture-feature-grid">
            <div class="culture-feature-media" style="min-height:230px;">
              <img src="./img/real/pueblo-ayuntamiento.webp" alt="Casa Consistorial del Ayuntamiento de Cumbres Mayores en Plaza de España" />
              <span class="culture-media-badge">Plaza de España · Casa Consistorial</span>
            </div>
            <div style="padding:1.5rem 1.75rem; display:flex; flex-direction:column; justify-content:center; gap:0.75rem;">
              <p class="kicker">ATENCIÓN AL CIUDADANO</p>
              <h2 style="font-size:1.45rem;">Un portal abierto para cualquier rincón del término municipal</h2>
              <p style="font-size:0.92rem;">
                Tanto si vives en el casco histórico como si paseas hacia las ermitas o caminos de la dehesa, puedes informarte de los bandos locales o comunicar cualquier incidencia pública para su seguimiento.
              </p>
              <div>
                <button type="button" class="btn btn-primary btn-sm" id="village-go-report">
                  ${Icons.svg('plus', 15)}
                  <span>Avisar de incidencia</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="editorial-grid-2" style="margin-bottom:1.5rem;">
          <section class="card bento-reveal" style="--delay:90ms;">
            <div class="card-header">
              <div>
                <p class="kicker">TABLÓN MUNICIPAL</p>
                <h2 style="margin-top:0.2rem;">Bandos y comunicados</h2>
              </div>
              <span style="color:var(--brand-accent);">${Icons.svg('megaphone', 22)}</span>
            </div>

            <div class="bando-list">
              ${notices.map(
                (n) => html`
                  <article class="bando-item">
                    <div class="bando-meta">
                      <span class="bando-tag">${n.tag}</span>
                      <span class="bando-date">${n.dateLabel}</span>
                    </div>
                    <h3 style="margin-bottom:0.3rem;">${n.title}</h3>
                    <p style="font-size:0.88rem;">${n.summary}</p>
                  </article>
                `
              )}
            </div>
          </section>

          <section class="card bento-reveal" style="--delay:140ms;">
            <div class="card-header">
              <div>
                <p class="kicker">DIRECTORIO LOCAL</p>
                <h2 style="margin-top:0.2rem;">Servicios y horarios</h2>
              </div>
              <span style="color:var(--brand-primary);">${Icons.svg('clock', 22)}</span>
            </div>

            <div style="display:flex; flex-direction:column; gap:0.85rem;">
              ${localServices.map(
                (srv) => html`
                  <div style="padding:0.95rem 1.05rem; border-radius:14px; background:var(--bg-canvas); border:1px solid var(--border-hairline);">
                    <div style="font-weight:700; color:var(--text-primary); margin-bottom:0.2rem;">${srv.name}</div>
                    <div class="mono" style="font-size:0.76rem; color:var(--brand-primary); margin-bottom:0.25rem;">${srv.schedule}</div>
                    <p style="font-size:0.84rem;">${srv.detail}</p>
                  </div>
                `
              )}
            </div>
          </section>
        </div>

        <section class="card caravan-highlight-card bento-reveal" style="--delay:175ms;">
          <div class="caravan-highlight-inner">
            <div style="display:flex; gap:1rem; align-items:flex-start;">
              <div class="caravan-icon-badge" aria-hidden="true">
                ${Icons.svg('caravan', 24)}
              </div>
              <div>
                <p class="kicker" style="color:var(--brand-primary); margin-bottom:0.2rem;">TURISMO ITINERANTE Y FIESTAS LOCALES</p>
                <h2 style="font-size:1.2rem; margin-bottom:0.3rem;">${caravanArea.name}</h2>
                <p style="font-size:0.88rem; max-width:74ch;">
                  Recuerda que en Cumbres Mayores hay espacios municipales habilitados para instalarse en caravanas o autocaravanas (${caravanArea.accessRoad}, ${caravanArea.spots.toLowerCase()}, agua potable y vaciado de aguas grises y negras). ${caravanArea.civicNotice}
                </p>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="village-go-rentals">
              ${Icons.svg('key', 15)}
              <span>Ir a Alquila en Cumbres</span>
            </button>
          </div>
        </section>
      `
    );

    container.querySelector('#village-go-report')?.addEventListener('click', () => onNavigate('report'));
    container.querySelector('#village-go-rentals')?.addEventListener('click', () => onNavigate('rentals'));
  }
};
