/**
 * Portada del Portal del Ciudadano — Cumbres Mayores (Huelva)
 * - Fotografía real impresionante del Castillo de Sancho IV, San Miguel y caserío de Cumbres Mayores
 * - CTA claro: "Avisar de incidencia" (en cualquier punto del municipio)
 * - Escaparate fotográfico real de Cultura, Gastronomía Ibérica (DOP Jabugo) y Tradiciones (Corpus, Romerías, Menhires)
 */

import { html, renderHTML, sanitizeURL } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { I18n } from '../utils/i18n.js';
import { Helpers } from '../utils/helpers.js';
import { store } from '../state/store.js';
import { CULTURE_PILLARS } from '../state/seedData.js';
import { IncidentService } from '../services/incidentService.js';
import { NotificationService } from '../services/notificationService.js';
import { MapComponent } from './mapComponent.js';

export function renderProgressBars(status) {
  const isDone = ['resuelta', 'cerrada'].includes(status);
  const isMid = ['en_revision', 'asignada', 'en_proceso'].includes(status);

  const step1 = isDone || isMid ? 'done' : 'active';
  const step2 = isDone ? 'done' : isMid ? 'active' : '';
  const step3 = isDone ? 'done' : '';

  return html`
    <div class="step-bars" aria-label="Progreso de la incidencia">
      <div class="step-bar-col ${step1}">
        <span class="step-bar-label">Recibida</span>
        <div class="step-bar-rail"></div>
      </div>
      <div class="step-bar-col ${step2}">
        <span class="step-bar-label">En marcha</span>
        <div class="step-bar-rail"></div>
      </div>
      <div class="step-bar-col ${step3}">
        <span class="step-bar-label">Resuelta</span>
        <div class="step-bar-rail"></div>
      </div>
    </div>
  `;
}

export function humanStatusLabel(status) {
  const map = {
    recibida: 'Recibida',
    en_revision: 'En revisión',
    asignada: 'Asignada',
    en_proceso: 'En marcha',
    resuelta: 'Resuelta',
    cerrada: 'Cerrada'
  };
  return map[status] || status;
}

export const HomeView = {
  render(container, { onNavigate, onOpenIncident, onRequireAuth }) {
    const { incidents, notices, heritage, trails, rentals, caravanArea } = store.getState();
    const metrics = IncidentService.getTransparencyMetrics();
    const featuredIncidents = incidents.slice(0, 3);
    const topNotices = notices.slice(0, 3);

    renderHTML(
      container,
      html`
        <!-- 1. HERO BENTO CON FOTOGRAFÍA REAL DE CUMBRES MAYORES -->
        <section class="citizen-hero-bento" aria-label="Bienvenida al Portal del Ciudadano">
          <div class="card hero-welcome-card bento-reveal" style="--delay: 0ms;">
            <div>
              <div class="kicker-pill" style="margin-bottom: 1.05rem;">
                <span class="live-dot" aria-hidden="true"></span>
                <span>${I18n.t('hero_kicker')}</span>
              </div>
              <h1 style="margin-bottom: 0.85rem;">${I18n.getDynamicGreeting()}</h1>
              <p style="max-width: 52ch; font-size: 1rem; line-height: 1.62;">
                ${I18n.t('hero_sub')}
              </p>
            </div>

            <div style="display:flex; flex-direction:column; gap: 0.85rem;">
              <div style="display:flex; flex-wrap:wrap; gap: 0.75rem;">
                <button type="button" class="btn btn-primary btn-lg" data-home-nav="report">
                  ${Icons.svg('plus', 19)}
                  <span>${I18n.t('hero_cta_primary')}</span>
                </button>
                <button type="button" class="btn btn-secondary btn-lg" data-home-nav="trails">
                  ${Icons.svg('hiking', 18)}
                  <span>Senderos y caminos</span>
                </button>
                <button type="button" class="btn btn-secondary btn-lg" data-home-nav="rentals">
                  ${Icons.svg('key', 18)}
                  <span>Alquila en Cumbres</span>
                </button>
              </div>

              <form id="hero-track-form" class="hero-tracker-bar" aria-label="Seguir incidencia por código">
                <span style="color:var(--text-muted); display:inline-flex;">${Icons.svg('search', 16)}</span>
                <label for="hero-track-input" class="sr-only">Código de seguimiento de incidencia</label>
                <input
                  id="hero-track-input"
                  type="text"
                  placeholder="${I18n.t('hero_track_ph')}"
                  autocomplete="off"
                />
                <button type="submit" class="btn btn-accent btn-sm" aria-label="Consultar código">
                  ${Icons.svg('arrowRight', 16)}
                </button>
              </form>
            </div>
          </div>

          <div class="card hero-panorama-card bento-reveal" id="hero-panorama" style="--delay: 65ms;">
            <img
              class="hero-panorama-img"
              src="./img/real/hero-cumbres-1280.webp"
              srcset="./img/real/hero-cumbres-760.webp 760w, ./img/real/hero-cumbres-1280.webp 1280w"
              sizes="(max-width: 1024px) 100vw, 620px"
              alt="Fotografía real del Castillo-Fortaleza de Sancho IV, la torre de San Miguel Arcángel y la sierra de Cumbres Mayores"
              fetchpriority="high"
            />
            <div class="hero-panorama-top">
              <button
                type="button"
                class="hero-panorama-badge"
                data-home-nav="clarity"
                style="cursor:pointer;"
              >
                <span class="live-dot" aria-hidden="true"></span>
                <span class="tabular-nums">${metrics.resolvedCount + 143} incidencias resueltas · ${metrics.avgDays} d media</span>
              </button>
            </div>
            <div class="hero-panorama-bottom">
              <div class="hero-panorama-caption">
                <div style="font-family:var(--font-mono); font-size:0.68rem; letter-spacing:0.08em; text-transform:uppercase; opacity:0.9;">
                  CUMBRES MAYORES · 635 M · HUELVA
                </div>
                <div style="font-family:var(--font-display); font-size:1.18rem; font-weight:600;">
                  Castillo de Sancho IV e Iglesia de San Miguel
                </div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-home-nav="heritage" style="background:rgba(255,253,249,0.92); color:#1D1B16;">
                <span>Paseo Patrimonial</span>
                ${Icons.svg('arrowRight', 14)}
              </button>
            </div>
          </div>
        </section>

        <!-- 2. ESCAPARATE DE CULTURA, GASTRONOMÍA IBÉRICA Y TRADICIONES DEL PUEBLO -->
        <section class="bento-reveal" style="--delay: 115ms; margin-bottom: 1.35rem;" aria-label="Cultura, gastronomía y tradiciones de Cumbres Mayores">
          <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:1rem; flex-wrap:wrap; margin-bottom:0.85rem;">
            <div>
              <p class="kicker">ORGULLO CUMBREÑO · DEHESA, HISTORIA Y FIESTAS</p>
              <h2 style="margin-top:0.15rem;">Cultura, gastronomía y tradiciones de nuestro pueblo</h2>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-home-nav="culture">
              <span>Descubrir a fondo</span>
              ${Icons.svg('arrowRight', 14)}
            </button>
          </div>

          <div class="editorial-grid-3">
            ${CULTURE_PILLARS.map(
              (c) => html`
                <button type="button" class="card card-interactive culture-mini-card" data-home-nav="culture">
                  <div class="culture-mini-img">
                    <img src="${sanitizeURL(c.photo)}" alt="${c.title}" loading="lazy" />
                    <span class="culture-media-badge">${c.badge}</span>
                  </div>
                  <div style="padding:1.15rem 1.25rem 1.3rem;">
                    <p class="kicker" style="margin-bottom:0.25rem; font-size:0.66rem;">${c.kicker}</p>
                    <h3 style="font-size:1.08rem; margin-bottom:0.4rem;">${c.title}</h3>
                    <p style="font-size:0.84rem; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden;">
                      ${c.description}
                    </p>
                  </div>
                </button>
              `
            )}
          </div>
        </section>

        <!-- 2B. SENDEROS OFICIALES, ALQUILA EN CUMBRES Y ESPACIOS PARA CARAVANAS / AUTOCARAVANAS -->
        <section class="bento-reveal" style="--delay: 140ms; margin-bottom: 1.35rem;" aria-label="Senderos, alquiler de viviendas en fiestas y espacios de autocaravanas">
          <div class="editorial-grid-2" style="margin-bottom: 1.15rem;">
            <article class="card" style="padding:0; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between;">
              <div class="heritage-img-frame" style="aspect-ratio: 16 / 8.5;">
                <img src="./img/real/sendero-pra447-dehesa.webp" alt="Senderos y dehesas oficiales de Cumbres Mayores" loading="lazy" />
                <div class="heritage-img-badges">
                  <span class="tracking-pill" style="background:rgba(255,253,249,0.94); color:#1D1B16;">${trails.length} rutas contrastadas</span>
                  <span class="trail-diff-badge trail-diff-baja">Baja · Media · Alta</span>
                </div>
              </div>
              <div style="padding:1.25rem 1.45rem 1.35rem; display:flex; flex-direction:column; gap:0.55rem;">
                <p class="kicker">NATURALEZA Y VÍAS PECUARIAS HOMOLOGADAS</p>
                <h2 style="font-size:1.25rem;">Senderos y caminos del pueblo</h2>
                <p style="font-size:0.87rem;">
                  Consulta todos los caminos oficiales de Cumbres Mayores (PR-A 447, etapas del GR-48, Vía Pecuaria a Cumbres de Enmedio, Ermita de la Esperanza y Rivera del Sillo) con su descripción y nivel de dificultad.
                </p>
                <div style="margin-top:0.25rem;">
                  <button type="button" class="btn btn-secondary btn-sm" data-home-nav="trails">
                    ${Icons.svg('hiking', 15)}
                    <span>Explorar senderos y caminos</span>
                  </button>
                </div>
              </div>
            </article>

            <article class="card" style="padding:0; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between;">
              <div class="heritage-img-frame" style="aspect-ratio: 16 / 8.5;">
                <img src="./img/real/pueblo-tejados.webp" alt="Casas serranas en Cumbres Mayores para alquilar en fiestas y escapadas" loading="lazy" />
                <div class="heritage-img-badges">
                  <span class="tracking-pill" style="background:rgba(255,253,249,0.94); color:#1D1B16;">${rentals.length} viviendas publicadas</span>
                  <span class="culture-media-badge" style="position:static;">Hasta 10 fotos por casa</span>
                </div>
              </div>
              <div style="padding:1.25rem 1.45rem 1.35rem; display:flex; flex-direction:column; gap:0.55rem;">
                <p class="kicker">ALOJAMIENTO EN FIESTAS, SABOREA Y CORPUS</p>
                <h2 style="font-size:1.25rem;">Alquila en Cumbres</h2>
                <p style="font-size:0.87rem;">
                  Tablón vecinal para evitar la falta de alojamiento cuando el pueblo se llena en fiestas: los vecinos pueden anunciar su casa con hasta 10 fotos, precio y descripción detallada sin intermediarios.
                </p>
                <div style="margin-top:0.25rem;">
                  <button type="button" class="btn btn-primary btn-sm" data-home-nav="rentals">
                    ${Icons.svg('key', 15)}
                    <span>Ver casas o anunciar mi vivienda</span>
                  </button>
                </div>
              </div>
            </article>
          </div>

          <!-- Recalcado expreso: Espacios habilitados para Caravanas y Autocaravanas -->
          <div class="card caravan-highlight-card">
            <div class="caravan-highlight-inner">
              <div style="display:flex; gap:1rem; align-items:flex-start;">
                <div class="caravan-icon-badge" aria-hidden="true">
                  ${Icons.svg('caravan', 24)}
                </div>
                <div>
                  <p class="kicker" style="color:var(--brand-primary); margin-bottom:0.15rem;">ESPACIOS HABILITADOS EN EL PUEBLO · CARAVANAS Y AUTOCARAVANAS</p>
                  <h3 style="font-size:1.14rem; margin-bottom:0.25rem;">
                    En Cumbres Mayores también dispones de área municipal gratuita para caravanas y autocaravanas
                  </h3>
                  <p style="font-size:0.86rem; max-width:82ch;">
                    El <strong>${caravanArea.name}</strong> (${caravanArea.accessRoad}, ${caravanArea.walkingDistance.toLowerCase()}) ofrece plazas niveladas, toma de agua potable y punto de vaciado de aguas grises y negras para quienes nos visitan en fiestas o rutas por la sierra.
                  </p>
                </div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-home-nav="rentals">
                <span>Ver ubicación y normas</span>
                ${Icons.svg('arrowRight', 14)}
              </button>
            </div>
          </div>
        </section>

        <!-- 3. MAPA EN VIVO + TABLÓN DE BANDOS -->
        <section class="citizen-mid-bento" aria-label="Mapa en vivo y tablón municipal">
          <div class="card bento-reveal" style="--delay: 165ms;">
            <div class="card-header">
              <div>
                <p class="kicker">CUALQUIER RINCÓN DEL MUNICIPIO</p>
                <h2 style="margin-top:0.2rem;">Mapa en vivo de incidencias</h2>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-home-nav="map">
                <span>Abrir mapa completo</span>
                ${Icons.svg('arrowRight', 14)}
              </button>
            </div>

            <div id="home-live-map" class="map-box map-box-preview" aria-label="Mapa interactivo de incidencias en Cumbres Mayores"></div>

            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-top:0.9rem; font-size:0.79rem; color:var(--text-muted);">
              <div style="display:flex; gap:1.1rem; flex-wrap:wrap;">
                <span><strong style="color:var(--brand-accent);">●</strong> Incidencia activa / En marcha</span>
                <span><strong style="color:var(--brand-primary);">●</strong> Resuelta</span>
              </div>
              <span>Pulsa cualquier marcador para ver su estado</span>
            </div>
          </div>

          <aside class="card bento-reveal" style="--delay: 205ms;" aria-label="Tablón del Pueblo y Bandos">
            <div class="card-header" style="margin-bottom:0.65rem;">
              <div>
                <p class="kicker">INFORMACIÓN MUNICIPAL</p>
                <h2 style="margin-top:0.2rem;">Bandos y avisos del pueblo</h2>
              </div>
              <span style="color:var(--brand-primary);">${Icons.svg('megaphone', 20)}</span>
            </div>

            <div class="bando-list">
              ${topNotices.map(
                (b) => html`
                  <article class="bando-item">
                    <div class="bando-meta">
                      <span class="bando-tag">${b.tag}</span>
                      <span class="bando-date">${b.dateLabel}</span>
                    </div>
                    <h3 style="font-size:1.02rem; margin-bottom:0.25rem;">${b.title}</h3>
                    <p style="font-size:0.84rem; line-height:1.5;">${b.summary}</p>
                  </article>
                `
              )}
            </div>

            <div style="margin-top:0.95rem;">
              <button type="button" class="btn btn-ghost btn-sm" data-home-nav="village" style="padding-left:0;">
                <span>Ver todos los bandos y Casa Consistorial</span>
                ${Icons.svg('arrowRight', 14)}
              </button>
            </div>
          </aside>
        </section>

        <!-- 4. ÚLTIMAS INCIDENCIAS EN EL PUEBLO -->
        <section class="card bento-reveal" style="--delay: 245ms;" aria-label="Últimas incidencias del municipio">
          <div class="card-header">
            <div>
              <p class="kicker">SEGUIMIENTO PÚBLICO EN TIEMPO REAL</p>
              <h2 style="margin-top:0.2rem;">Últimas incidencias comunicadas</h2>
            </div>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" data-home-nav="report">
                ${Icons.svg('plus', 14)}
                <span>Avisar de incidencia</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-home-nav="incidents">
                Ver todas (${incidents.length})
              </button>
            </div>
          </div>

          <div class="street-cards-grid">
            ${featuredIncidents.map(
              (inc) => html`
                <article class="street-report-card">
                  <div>
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.65rem;">
                      <span class="tracking-pill">${inc.trackingCode}</span>
                      <span class="badge badge-${inc.status}">${humanStatusLabel(inc.status)}</span>
                    </div>
                    <button
                      type="button"
                      data-open-incident="${inc.id}"
                      style="background:none; border:none; padding:0; text-align:left; width:100%;"
                    >
                      <h3 style="margin-bottom:0.35rem;">${inc.title}</h3>
                      <p style="font-size:0.84rem; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
                        ${inc.description}
                      </p>
                    </button>
                  </div>

                  <div>
                    ${renderProgressBars(inc.status)}
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; font-size:0.78rem; color:var(--text-muted);">
                      <span>${inc.address} · ${Helpers.getRelativeTime(inc.createdAt)}</span>
                      <button type="button" class="btn btn-secondary btn-sm" data-support-inc="${inc.id}">
                        <span>+1 Sumarme</span>
                        <strong class="mono">${inc.adherentsCount || 1}</strong>
                      </button>
                    </div>
                  </div>
                </article>
              `
            )}
          </div>
        </section>

        <!-- 5. PASEO PATRIMONIAL CON FOTOS REALES (PREVIEW) -->
        <section class="bento-reveal" style="--delay: 285ms; margin-top: 1.35rem;" aria-label="Monumentos de Cumbres Mayores">
          <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:1rem; flex-wrap:wrap; margin-bottom:0.85rem;">
            <div>
              <p class="kicker">PASEO PATRIMONIAL · FOTOGRAFÍAS REALES</p>
              <h2 style="margin-top:0.15rem;">Joyas monumentales de Cumbres Mayores</h2>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-home-nav="heritage">
              <span>Ver las ${heritage.length} paradas</span>
              ${Icons.svg('arrowRight', 14)}
            </button>
          </div>

          <div class="editorial-grid-3">
            ${heritage.slice(0, 3).map(
              (h) => html`
                <button type="button" class="card card-interactive culture-mini-card" data-home-nav="heritage">
                  <div class="culture-mini-img">
                    <img src="${sanitizeURL(h.photo)}" alt="${h.name}" loading="lazy" />
                  </div>
                  <div style="padding:1.1rem 1.25rem;">
                    <p class="form-hint" style="margin-bottom:0.2rem;">${h.period}</p>
                    <h3 style="font-size:1.06rem;">${h.name}</h3>
                  </div>
                </button>
              `
            )}
          </div>
        </section>
      `
    );

    MapComponent.mount('home-live-map', {
      interactive: false,
      onSelectIncident: onOpenIncident
    });

    const panoCard = container.querySelector('#hero-panorama');
    if (panoCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panoCard.addEventListener('pointermove', (e) => {
        const rect = panoCard.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        panoCard.style.setProperty('--pan-x', `${(-relX * 10).toFixed(1)}px`);
        panoCard.style.setProperty('--pan-y', `${(-relY * 8).toFixed(1)}px`);
      });
      panoCard.addEventListener('pointerleave', () => {
        panoCard.style.setProperty('--pan-x', '0px');
        panoCard.style.setProperty('--pan-y', '0px');
      });
    }

    container.querySelector('#hero-track-form')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const rawCode = container.querySelector('#hero-track-input')?.value.trim().toUpperCase() || '';
      if (!rawCode) {
        NotificationService.showToast('Introduce un código', 'Por ejemplo: CM-2026-00481', 'info');
        return;
      }
      const match = store.getState().incidents.find(
        (i) => i.trackingCode.toUpperCase() === rawCode || i.trackingCode.toUpperCase().includes(rawCode)
      );
      if (match) {
        onOpenIncident(match.id);
      } else {
        NotificationService.showToast('Código no localizado', `No existe ninguna incidencia con "${rawCode}".`, 'warning');
      }
    });

    container.querySelectorAll('[data-home-nav]').forEach((btn) => {
      btn.addEventListener('click', () => onNavigate(btn.dataset.homeNav));
    });

    container.querySelectorAll('[data-open-incident]').forEach((btn) => {
      btn.addEventListener('click', () => onOpenIncident(btn.dataset.openIncident));
    });

    container.querySelectorAll('[data-support-inc]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          const ok = await IncidentService.toggleAdherence(btn.dataset.supportInc, onRequireAuth);
          if (ok !== null) {
            this.render(container, { onNavigate, onOpenIncident, onRequireAuth });
          }
        } catch (err) {
          NotificationService.showToast('Aviso', err.message, 'warning');
        }
      });
    });
  }
};
