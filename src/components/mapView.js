/**
 * Mapa en Vivo de Cumbres Mayores — Cartografía Interactiva de Incidencias, Patrimonio y Área de Autocaravanas
 * Sin animaciones CSS con transform sobre el contenedor del mapa para garantizar renderizado nítido al 100%.
 */

import { html, renderHTML } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { I18n } from '../utils/i18n.js';
import { I18nContent } from '../utils/i18nContent.js';
import { store } from '../state/store.js';
import { MapComponent } from './mapComponent.js';
import { humanStatusLabel } from './homeView.js';

export const MapView = {
  filterMode: 'all', // 'all' | 'active' | 'resolved'
  layerMode: 'osm',  // 'osm' | 'topo' | 'satellite'
  showLandmarks: true,

  render(container, { onOpenIncident, onNavigate }) {
    const { incidents, heritage, caravanArea } = store.getState();
    const cArea = I18nContent.caravan(caravanArea);

    const filteredIncidents = incidents.filter((inc) => {
      if (this.filterMode === 'active') return !['resuelta', 'cerrada'].includes(inc.status);
      if (this.filterMode === 'resolved') return ['resuelta', 'cerrada'].includes(inc.status);
      return true;
    });

    const landmarks = this.showLandmarks
      ? [
          {
            id: 'lm-caravanas',
            kind: 'caravan',
            tag: I18n.t('rentals_caravan_pill'),
            name: cArea.name,
            subtitle: `${cArea.accessRoad} · ${I18n.t('map_caravan_sub')}`,
            lat: 38.0652,
            lng: -6.6438
          },
          ...heritage.map((rawH) => {
            const h = I18nContent.heritage(rawH);
            return {
              id: h.id,
              kind: 'heritage',
              tag: I18n.t('nav_heritage').toUpperCase(),
              name: h.name,
              subtitle: h.period,
              lat: h.lat,
              lng: h.lng
            };
          })
        ]
      : [];

    renderHTML(
      container,
      html`
        <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:1rem; flex-wrap:wrap; margin-bottom:1.2rem;">
          <div>
            <p class="kicker">${I18n.t('map_kicker')}</p>
            <h1 style="margin-top:0.2rem;">${I18n.t('map_title')}</h1>
            <p style="margin-top:0.35rem; max-width:68ch;">
              ${I18n.t('map_sub')}
            </p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="mapview-report-btn">
            ${Icons.svg('plus', 15)}
            <span>${I18n.t('hero_cta_primary')}</span>
          </button>
        </div>

        <!-- Barra de capas y filtros del mapa -->
        <div
          class="card"
          style="padding:0.9rem 1.15rem; margin-bottom:1.15rem; display:flex; align-items:center; justify-content:space-between; gap:0.85rem; flex-wrap:wrap;"
        >
          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;" role="group" aria-label="${I18n.t('map_title')}">
            <button type="button" class="trail-filter-pill ${this.filterMode === 'all' ? 'active' : ''}" data-map-filter="all">
              ${I18n.t('map_filter_all', { count: incidents.length })}
            </button>
            <button type="button" class="trail-filter-pill ${this.filterMode === 'active' ? 'active' : ''}" data-map-filter="active">
              ${I18n.t('map_filter_active')}
            </button>
            <button type="button" class="trail-filter-pill ${this.filterMode === 'resolved' ? 'active' : ''}" data-map-filter="resolved">
              ${I18n.t('map_filter_resolved')}
            </button>
            <button type="button" class="trail-filter-pill ${this.showLandmarks ? 'active' : ''}" id="toggle-landmarks-btn">
              ${I18n.t('map_toggle_landmarks')}
            </button>
          </div>

          <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;" role="group" aria-label="Map layers">
            <button type="button" class="btn ${this.layerMode === 'osm' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-map-layer="osm">
              ${I18n.t('map_layer_osm')}
            </button>
            <button type="button" class="btn ${this.layerMode === 'topo' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-map-layer="topo">
              ${I18n.t('map_layer_topo')}
            </button>
            <button type="button" class="btn ${this.layerMode === 'satellite' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-map-layer="satellite">
              ${I18n.t('map_layer_sat')}
            </button>
          </div>
        </div>

        <!-- Mapa + Índice lateral interactivo (sin transform CSS para evitar desplazamientos de Leaflet) -->
        <div class="live-map-layout">
          <div class="card" style="padding:0.85rem;">
            <div
              id="full-village-map"
              class="map-box"
              style="height:540px;"
              aria-label="${I18n.t('map_title')}"
            ></div>
            <div style="display:flex; gap:1.1rem; flex-wrap:wrap; padding:0.7rem 0.35rem 0.2rem; font-size:0.78rem; color:var(--text-muted);">
              <span><strong style="color:#B91C1C;">●</strong> ${I18n.t('map_legend_received')}</span>
              <span><strong style="color:#A53C17;">●</strong> ${I18n.t('map_legend_progress')}</span>
              <span><strong style="color:#1B4332;">●</strong> ${I18n.t('map_legend_resolved')}</span>
              <span><strong style="color:#85550B;">■</strong> ${I18n.t('map_legend_landmark')}</span>
            </div>
          </div>

          <aside class="card" style="padding:1.15rem; max-height:605px; overflow-y:auto;" aria-label="${I18n.t('map_side_title')}">
            <p class="kicker" style="margin-bottom:0.2rem;">${I18n.t('map_side_kicker', { count: filteredIncidents.length })}</p>
            <h2 style="font-size:1.15rem; margin-bottom:0.85rem;">${I18n.t('map_side_title')}</h2>

            <div style="display:flex; flex-direction:column; gap:0.6rem;">
              ${filteredIncidents.map(
                (inc) => html`
                  <div class="map-side-item">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.25rem;">
                      <span class="tracking-pill">${inc.trackingCode}</span>
                      <span class="badge badge-${inc.status}">${humanStatusLabel(inc.status)}</span>
                    </div>
                    <button
                      type="button"
                      class="map-focus-link"
                      data-focus-inc="${inc.id}"
                      data-lat="${inc.lat}"
                      data-lng="${inc.lng}"
                    >
                      <strong>${inc.title}</strong>
                      <span>${inc.address}</span>
                    </button>
                    <div style="margin-top:0.4rem; display:flex; justify-content:flex-end;">
                      <button type="button" class="btn btn-ghost btn-sm" data-open-inc-modal="${inc.id}" style="padding:0.2rem 0.5rem; font-size:0.76rem;">
                        ${I18n.t('map_open_detail')}
                      </button>
                    </div>
                  </div>
                `
              )}

              ${this.showLandmarks
                ? html`
                    <div class="map-side-item" style="border-color:var(--brand-primary); background:var(--brand-primary-soft);">
                      <div style="font-family:var(--font-mono); font-size:0.68rem; font-weight:700; color:var(--brand-primary); margin-bottom:0.2rem;">
                        ${I18n.t('rentals_caravan_pill')}
                      </div>
                      <button
                        type="button"
                        class="map-focus-link"
                        data-focus-inc="lm-caravanas"
                        data-lat="38.0652"
                        data-lng="-6.6438"
                      >
                        <strong>${cArea.name}</strong>
                        <span>${I18n.t('map_caravan_sub')}</span>
                      </button>
                    </div>
                  `
                : ''}
            </div>
          </aside>
        </div>
      `
    );

    MapComponent.mount('full-village-map', {
      incidents: filteredIncidents,
      extraLandmarks: landmarks,
      interactive: true,
      layerMode: this.layerMode,
      onSelectIncident: onOpenIncident
    });

    container.querySelector('#mapview-report-btn')?.addEventListener('click', () => {
      if (onNavigate) onNavigate('report');
    });

    container.querySelectorAll('[data-map-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.filterMode = btn.dataset.mapFilter;
        this.render(container, { onOpenIncident, onNavigate });
      });
    });

    container.querySelector('#toggle-landmarks-btn')?.addEventListener('click', () => {
      this.showLandmarks = !this.showLandmarks;
      this.render(container, { onOpenIncident, onNavigate });
    });

    container.querySelectorAll('[data-map-layer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.layerMode = btn.dataset.mapLayer;
        this.render(container, { onOpenIncident, onNavigate });
      });
    });

    container.querySelectorAll('[data-focus-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        MapComponent.focusMarker(
          'full-village-map',
          btn.dataset.focusInc,
          Number(btn.dataset.lat),
          Number(btn.dataset.lng),
          17
        );
      });
    });

    container.querySelectorAll('[data-open-inc-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (onOpenIncident) onOpenIncident(btn.dataset.openIncModal);
      });
    });
  }
};
