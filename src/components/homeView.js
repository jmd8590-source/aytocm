/**
 * Portada del Portal del Ciudadano — Cumbres Mayores (Huelva)
 * - Fotografía real impresionante del Castillo de Sancho IV, San Miguel y caserío de Cumbres Mayores
 * - CTA claro: "Avisar de incidencia" (en cualquier punto del municipio)
 * - Escaparate fotográfico real de Cultura, Gastronomía Ibérica (DOP Jabugo) y Tradiciones (Corpus, Romerías, Menhires)
 */

import { html, renderHTML, sanitizeURL } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { I18n } from '../utils/i18n.js';
import { I18nContent } from '../utils/i18nContent.js';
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
    <div class="step-bars" aria-label="${I18n.t('progress_aria')}">
      <div class="step-bar-col ${step1}">
        <span class="step-bar-label">${I18n.t('progress_received')}</span>
        <div class="step-bar-rail"></div>
      </div>
      <div class="step-bar-col ${step2}">
        <span class="step-bar-label">${I18n.t('progress_mid')}</span>
        <div class="step-bar-rail"></div>
      </div>
      <div class="step-bar-col ${step3}">
        <span class="step-bar-label">${I18n.t('progress_resolved')}</span>
        <div class="step-bar-rail"></div>
      </div>
    </div>
  `;
}

export function humanStatusLabel(status) {
  return I18n.statusLabel(status);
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
        <section class="citizen-hero-bento" aria-label="${I18n.t('hero_aria')}">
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
                  <span>${I18n.t('hero_cta_trails')}</span>
                </button>
                <button type="button" class="btn btn-secondary btn-lg" data-home-nav="rentals">
                  ${Icons.svg('key', 18)}
                  <span>${I18n.t('hero_cta_rentals')}</span>
                </button>
              </div>

              <form id="hero-track-form" class="hero-tracker-bar" aria-label="${I18n.t('hero_track_aria')}">
                <span style="color:var(--text-muted); display:inline-flex;">${Icons.svg('search', 16)}</span>
                <label for="hero-track-input" class="sr-only">${I18n.t('hero_track_ph')}</label>
                <input
                  id="hero-track-input"
                  type="text"
                  placeholder="${I18n.t('hero_track_ph')}"
                  autocomplete="off"
                />
                <button type="submit" class="btn btn-accent btn-sm" aria-label="${I18n.t('hero_track_aria')}">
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
              alt="${I18n.t('hero_pano_alt')}"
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
                <span class="tabular-nums">${I18n.t('hero_badge_resolved', { count: metrics.resolvedCount + 143, days: metrics.avgDays })}</span>
              </button>
            </div>
            <div class="hero-panorama-bottom">
              <div class="hero-panorama-caption">
                <div style="font-family:var(--font-mono); font-size:0.68rem; letter-spacing:0.08em; text-transform:uppercase; opacity:0.9;">
                  ${I18n.t('hero_pano_kicker')}
                </div>
                <div style="font-family:var(--font-display); font-size:1.18rem; font-weight:600;">
                  ${I18n.t('hero_pano_title')}
                </div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-home-nav="heritage" style="background:rgba(255,253,249,0.92); color:#1D1B16;">
                <span>${I18n.t('nav_heritage')}</span>
                ${Icons.svg('arrowRight', 14)}
              </button>
            </div>
          </div>
        </section>

        <!-- 2. ESCAPARATE DE CULTURA, GASTRONOMÍA IBÉRICA Y TRADICIONES DEL PUEBLO -->
        <section class="bento-reveal" style="--delay: 115ms; margin-bottom: 1.35rem;" aria-label="${I18n.t('home_culture_title')}">
          <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:1rem; flex-wrap:wrap; margin-bottom:0.85rem;">
            <div>
              <p class="kicker">${I18n.t('home_culture_kicker')}</p>
              <h2 style="margin-top:0.15rem;">${I18n.t('home_culture_title')}</h2>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-home-nav="culture">
              <span>${I18n.t('home_culture_more')}</span>
              ${Icons.svg('arrowRight', 14)}
            </button>
          </div>

          <div class="editorial-grid-3">
            ${CULTURE_PILLARS.map((rawItem) => {
              const c = I18nContent.culture(rawItem);
              return html`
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
              `;
            })}
          </div>
        </section>

        <!-- 2B. SENDEROS OFICIALES, ALQUILA EN CUMBRES Y ESPACIOS PARA CARAVANAS / AUTOCARAVANAS -->
        <section class="bento-reveal" style="--delay: 140ms; margin-bottom: 1.35rem;" aria-label="${I18n.t('home_trails_title')}">
          <div class="editorial-grid-2" style="margin-bottom: 1.15rem;">
            <article class="card" style="padding:0; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between;">
              <div class="heritage-img-frame" style="aspect-ratio: 16 / 8.5;">
                <img src="./img/real/sendero-pra447-dehesa.webp" alt="${I18n.t('home_trails_title')}" loading="lazy" />
                <div class="heritage-img-badges">
                  <span class="tracking-pill" style="background:rgba(255,253,249,0.94); color:#1D1B16;">${I18n.t('home_trails_badge', { count: trails.length })}</span>
                  <span class="trail-diff-badge trail-diff-baja">${I18n.t('home_trails_diff')}</span>
                </div>
              </div>
              <div style="padding:1.25rem 1.45rem 1.35rem; display:flex; flex-direction:column; gap:0.55rem;">
                <p class="kicker">${I18n.t('home_trails_kicker')}</p>
                <h2 style="font-size:1.25rem;">${I18n.t('home_trails_title')}</h2>
                <p style="font-size:0.87rem;">${I18n.t('home_trails_desc')}</p>
                <div style="margin-top:0.25rem;">
                  <button type="button" class="btn btn-secondary btn-sm" data-home-nav="trails">
                    ${Icons.svg('hiking', 15)}
                    <span>${I18n.t('home_trails_cta')}</span>
                  </button>
                </div>
              </div>
            </article>

            <article class="card" style="padding:0; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between;">
              <div class="heritage-img-frame" style="aspect-ratio: 16 / 8.5;">
                <img src="./img/real/pueblo-tejados.webp" alt="${I18n.t('home_rentals_title')}" loading="lazy" />
                <div class="heritage-img-badges">
                  <span class="tracking-pill" style="background:rgba(255,253,249,0.94); color:#1D1B16;">${I18n.t('home_rentals_badge', { count: rentals.length })}</span>
                  <span class="culture-media-badge" style="position:static;">${I18n.t('home_rentals_photos')}</span>
                </div>
              </div>
              <div style="padding:1.25rem 1.45rem 1.35rem; display:flex; flex-direction:column; gap:0.55rem;">
                <p class="kicker">${I18n.t('home_rentals_kicker')}</p>
                <h2 style="font-size:1.25rem;">${I18n.t('home_rentals_title')}</h2>
                <p style="font-size:0.87rem;">${I18n.t('home_rentals_desc')}</p>
                <div style="margin-top:0.25rem;">
                  <button type="button" class="btn btn-primary btn-sm" data-home-nav="rentals">
                    ${Icons.svg('key', 15)}
                    <span>${I18n.t('home_rentals_cta')}</span>
                  </button>
                </div>
              </div>
            </article>
          </div>

          <!-- Recalcado expreso: Espacios habilitados para Caravanas y Autocaravanas -->
          ${(() => {
            const cArea = I18nContent.caravan(caravanArea);
            return html`
              <div class="card caravan-highlight-card">
                <div class="caravan-highlight-inner">
                  <div style="display:flex; gap:1rem; align-items:flex-start;">
                    <div class="caravan-icon-badge" aria-hidden="true">
                      ${Icons.svg('caravan', 24)}
                    </div>
                    <div>
                      <p class="kicker" style="color:var(--brand-primary); margin-bottom:0.15rem;">${I18n.t('home_caravan_kicker')}</p>
                      <h3 style="font-size:1.14rem; margin-bottom:0.25rem;">${I18n.t('home_caravan_title')}</h3>
                      <p style="font-size:0.86rem; max-width:82ch;">
                        ${I18n.t('home_caravan_desc', { name: cArea.name, road: cArea.accessRoad, distance: cArea.walkingDistance.replace(/^A /, 'a ') })}
                      </p>
                    </div>
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm" data-home-nav="rentals">
                    <span>${I18n.t('home_caravan_cta')}</span>
                    ${Icons.svg('arrowRight', 14)}
                  </button>
                </div>
              </div>
            `;
          })()}
        </section>

        <!-- 3. MAPA EN VIVO + TABLÓN DE BANDOS -->
        <section class="citizen-mid-bento" aria-label="${I18n.t('home_map_title')}">
          <div class="card bento-reveal" style="--delay: 165ms;">
            <div class="card-header">
              <div>
                <p class="kicker">${I18n.t('home_map_kicker')}</p>
                <h2 style="margin-top:0.2rem;">${I18n.t('home_map_title')}</h2>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-home-nav="map">
                <span>${I18n.t('home_map_cta')}</span>
                ${Icons.svg('arrowRight', 14)}
              </button>
            </div>

            <div id="home-live-map" class="map-box map-box-preview" aria-label="${I18n.t('home_map_title')}"></div>

            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-top:0.9rem; font-size:0.79rem; color:var(--text-muted);">
              <div style="display:flex; gap:1.1rem; flex-wrap:wrap;">
                <span><strong style="color:var(--brand-accent);">●</strong> ${I18n.t('home_map_legend_active')}</span>
                <span><strong style="color:var(--brand-primary);">●</strong> ${I18n.t('home_map_legend_resolved')}</span>
              </div>
              <span>${I18n.t('home_map_hint')}</span>
            </div>
          </div>

          <aside class="card bento-reveal" style="--delay: 205ms;" aria-label="${I18n.t('home_notices_title')}">
            <div class="card-header" style="margin-bottom:0.65rem;">
              <div>
                <p class="kicker">${I18n.t('home_notices_kicker')}</p>
                <h2 style="margin-top:0.2rem;">${I18n.t('home_notices_title')}</h2>
              </div>
              <span style="color:var(--brand-primary);">${Icons.svg('megaphone', 20)}</span>
            </div>

            <div class="bando-list">
              ${topNotices.map((rawB) => {
                const b = I18nContent.notice(rawB);
                return html`
                  <article class="bando-item">
                    <div class="bando-meta">
                      <span class="bando-tag">${b.tag}</span>
                      <span class="bando-date">${b.dateLabel}</span>
                    </div>
                    <h3 style="font-size:1.02rem; margin-bottom:0.25rem;">${b.title}</h3>
                    <p style="font-size:0.84rem; line-height:1.5;">${b.summary}</p>
                  </article>
                `;
              })}
            </div>

            <div style="margin-top:0.95rem;">
              <button type="button" class="btn btn-ghost btn-sm" data-home-nav="village" style="padding-left:0;">
                <span>${I18n.t('home_notices_more')}</span>
                ${Icons.svg('arrowRight', 14)}
              </button>
            </div>
          </aside>
        </section>

        <!-- 4. ÚLTIMAS INCIDENCIAS EN EL PUEBLO -->
        <section class="card bento-reveal" style="--delay: 245ms;" aria-label="${I18n.t('home_inc_title')}">
          <div class="card-header">
            <div>
              <p class="kicker">${I18n.t('home_inc_kicker')}</p>
              <h2 style="margin-top:0.2rem;">${I18n.t('home_inc_title')}</h2>
            </div>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" data-home-nav="report">
                ${Icons.svg('plus', 14)}
                <span>${I18n.t('hero_cta_primary')}</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-home-nav="incidents">
                ${I18n.t('home_inc_all', { count: incidents.length })}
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
                        <span>${I18n.t('support_plus_one')}</span>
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
        <section class="bento-reveal" style="--delay: 285ms; margin-top: 1.35rem;" aria-label="${I18n.t('home_heritage_title')}">
          <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:1rem; flex-wrap:wrap; margin-bottom:0.85rem;">
            <div>
              <p class="kicker">${I18n.t('home_heritage_kicker')}</p>
              <h2 style="margin-top:0.15rem;">${I18n.t('home_heritage_title')}</h2>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-home-nav="heritage">
              <span>${I18n.t('home_heritage_more', { count: heritage.length })}</span>
              ${Icons.svg('arrowRight', 14)}
            </button>
          </div>

          <div class="editorial-grid-3">
            ${heritage.slice(0, 3).map((rawH) => {
              const h = I18nContent.heritage(rawH);
              return html`
                <button type="button" class="card card-interactive culture-mini-card" data-home-nav="heritage">
                  <div class="culture-mini-img">
                    <img src="${sanitizeURL(h.photo)}" alt="${h.name}" loading="lazy" />
                  </div>
                  <div style="padding:1.1rem 1.25rem;">
                    <p class="form-hint" style="margin-bottom:0.2rem;">${h.period}</p>
                    <h3 style="font-size:1.06rem;">${h.name}</h3>
                  </div>
                </button>
              `;
            })}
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
