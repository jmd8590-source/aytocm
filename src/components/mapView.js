/**
 * Mapa en Vivo de Cumbres Mayores — Cartografía Interactiva de Incidencias, Patrimonio y Área de Autocaravanas
 * Sin animaciones CSS con transform sobre el contenedor del mapa para garantizar renderizado nítido al 100%.
 */

import { html, renderHTML } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { store } from '../state/store.js';
import { MapComponent } from './mapComponent.js';
import { humanStatusLabel } from './homeView.js';

export const MapView = {
  filterMode: 'all', // 'all' | 'active' | 'resolved'
  layerMode: 'osm',  // 'osm' | 'topo' | 'satellite'
  showLandmarks: true,

  render(container, { onOpenIncident, onNavigate }) {
    const { incidents, heritage, caravanArea } = store.getState();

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
            tag: 'AUTOCARAVANAS Y CARAVANAS',
            name: caravanArea.name,
            subtitle: `${caravanArea.accessRoad} · Gratuita (agua y vaciado)`,
            lat: 38.0652,
            lng: -6.6438
          },
          ...heritage.map((h) => ({
            id: h.id,
            kind: 'heritage',
            tag: 'PATRIMONIO CUMBREÑO',
            name: h.name,
            subtitle: h.period,
            lat: h.lat,
            lng: h.lng
          }))
        ]
      : [];

    renderHTML(
      container,
      html`
        <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:1rem; flex-wrap:wrap; margin-bottom:1.2rem;">
          <div>
            <p class="kicker">CARTOGRAFÍA INTERACTIVA · 21380 CUMBRES MAYORES (HUELVA)</p>
            <h1 style="margin-top:0.2rem;">Mapa en vivo de Cumbres Mayores</h1>
            <p style="margin-top:0.35rem; max-width:68ch;">
              Visualiza en tiempo real las incidencias comunicadas en cualquier calle o plaza del pueblo, así como los monumentos principales y el Área Municipal de Caravanas y Autocaravanas.
            </p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="mapview-report-btn">
            ${Icons.svg('plus', 15)}
            <span>Avisar de incidencia</span>
          </button>
        </div>

        <!-- Barra de capas y filtros del mapa -->
        <div
          class="card"
          style="padding:0.9rem 1.15rem; margin-bottom:1.15rem; display:flex; align-items:center; justify-content:space-between; gap:0.85rem; flex-wrap:wrap;"
        >
          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;" role="group" aria-label="Filtrar marcadores del mapa">
            <button type="button" class="trail-filter-pill ${this.filterMode === 'all' ? 'active' : ''}" data-map-filter="all">
              Todas las incidencias (${incidents.length})
            </button>
            <button type="button" class="trail-filter-pill ${this.filterMode === 'active' ? 'active' : ''}" data-map-filter="active">
              Activas / En marcha
            </button>
            <button type="button" class="trail-filter-pill ${this.filterMode === 'resolved' ? 'active' : ''}" data-map-filter="resolved">
              Resueltas
            </button>
            <button type="button" class="trail-filter-pill ${this.showLandmarks ? 'active' : ''}" id="toggle-landmarks-btn">
              Patrimonio y Autocaravanas
            </button>
          </div>

          <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;" role="group" aria-label="Tipo de cartografía">
            <button type="button" class="btn ${this.layerMode === 'osm' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-map-layer="osm">
              Callejero
            </button>
            <button type="button" class="btn ${this.layerMode === 'topo' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-map-layer="topo">
              Relieve y sierra
            </button>
            <button type="button" class="btn ${this.layerMode === 'satellite' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-map-layer="satellite">
              Satélite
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
              aria-label="Mapa completo en vivo de Cumbres Mayores"
            ></div>
            <div style="display:flex; gap:1.1rem; flex-wrap:wrap; padding:0.7rem 0.35rem 0.2rem; font-size:0.78rem; color:var(--text-muted);">
              <span><strong style="color:#B91C1C;">●</strong> Recibida / Urgente</span>
              <span><strong style="color:#A53C17;">●</strong> En revisión o en marcha</span>
              <span><strong style="color:#1B4332;">●</strong> Resuelta</span>
              <span><strong style="color:#85550B;">■</strong> Monumento / Área de Autocaravanas</span>
            </div>
          </div>

          <aside class="card" style="padding:1.15rem; max-height:605px; overflow-y:auto;" aria-label="Listado rápido de puntos en el mapa">
            <p class="kicker" style="margin-bottom:0.2rem;">PUNTOS EN EL MAPA (${filteredIncidents.length})</p>
            <h2 style="font-size:1.15rem; margin-bottom:0.85rem;">Pulsa para centrar en la calle</h2>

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
                        Abrir ficha completa →
                      </button>
                    </div>
                  </div>
                `
              )}

              ${this.showLandmarks
                ? html`
                    <div class="map-side-item" style="border-color:var(--brand-primary); background:var(--brand-primary-soft);">
                      <div style="font-family:var(--font-mono); font-size:0.68rem; font-weight:700; color:var(--brand-primary); margin-bottom:0.2rem;">
                        ESPACIO HABILITADO · A-5300
                      </div>
                      <button
                        type="button"
                        class="map-focus-link"
                        data-focus-inc="lm-caravanas"
                        data-lat="38.0652"
                        data-lng="-6.6438"
                      >
                        <strong>${caravanArea.name}</strong>
                        <span>Agua potable y vaciado gratuito · A 5-10 min a pie del Castillo</span>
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
