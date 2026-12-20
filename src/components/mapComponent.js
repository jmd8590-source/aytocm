/**
 * Bundled Resilient Leaflet Map Component — Cumbres Mayores (Huelva)
 * - Uses OpenStreetMap standard tiles by default with automatic fallback to Carto Voyager + optional Esri Aerial Satellite view
 * - Uses ResizeObserver + multi-stage invalidateSize() so the map never collapses or renders blank during transitions
 */

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { store } from '../state/store.js';
import { escapeHTML } from '../utils/security.js';

const STATUS_COLORS = {
  recibida: '#B91C1C',
  en_revision: '#B45309',
  asignada: '#B45309',
  en_proceso: '#A53C17',
  resuelta: '#1B4332',
  cerrada: '#5C5852'
};

const TILE_PROVIDERS = {
  osm: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    options: {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }
  },
  topo: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    options: {
      attribution: '&copy; Esri &copy; OpenStreetMap',
      maxZoom: 18
    }
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    options: {
      attribution: '&copy; Esri World Imagery',
      maxZoom: 18
    }
  }
};

export const MapComponent = {
  instances: new Map(),
  observers: new Map(),
  markerRegistry: new Map(),

  mount(
    containerId,
    {
      incidents = null,
      extraLandmarks = [],
      interactive = true,
      layerMode = 'osm',
      onSelectIncident = null,
      onPickCoords = null
    } = {}
  ) {
    const el = document.getElementById(containerId);
    if (!el) return null;

    this.destroyOne(containerId);

    const mun = store.getState().municipality;
    const map = L.map(el, {
      center: [mun.centerLat, mun.centerLng],
      zoom: mun.zoom,
      scrollWheelZoom: interactive,
      zoomControl: true
    });

    const chosen = TILE_PROVIDERS[layerMode] || TILE_PROVIDERS.osm;
    let activeTileLayer = L.tileLayer(chosen.url, chosen.options).addTo(map);

    // Automatic fallback if primary tile server fails or is blocked
    let tileErrors = 0;
    let switchedFallback = false;
    activeTileLayer.on('tileerror', () => {
      tileErrors += 1;
      if (!switchedFallback && tileErrors >= 3 && layerMode === 'osm') {
        switchedFallback = true;
        map.removeLayer(activeTileLayer);
        activeTileLayer = L.tileLayer(TILE_PROVIDERS.topo.url, TILE_PROVIDERS.topo.options).addTo(map);
      }
    });

    const markersById = new Map();
    const list = incidents || store.getState().incidents;

    list.forEach((inc) => {
      const lat = Number(inc.lat);
      const lng = Number(inc.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

      const color = STATUS_COLORS[inc.status] || '#1B4332';
      const isLive = !['resuelta', 'cerrada'].includes(inc.status);

      const icon = L.divIcon({
        className: 'custom-live-pin-wrap',
        html: `<div class="live-marker-pin ${isLive ? 'pulsing' : ''}" style="background:${color}; color:${color};"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });

      const marker = L.marker([lat, lng], { icon }).addTo(map);
      const popupHtml = `
        <div style="font-family: Inter, sans-serif; min-width: 190px;">
          <div style="font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #5C5852; font-weight: 600;">${escapeHTML(inc.trackingCode)}</div>
          <div style="font-weight: 700; font-size: 13px; margin: 3px 0 4px; color: #1D1B16;">${escapeHTML(inc.title)}</div>
          <div style="font-size: 12px; color: #4A4741;">${escapeHTML(inc.address)}</div>
        </div>
      `;
      marker.bindPopup(popupHtml);
      markersById.set(inc.id, marker);

      if (onSelectIncident) {
        marker.on('dblclick', () => onSelectIncident(inc.id));
      }
    });

    // Optional heritage / caravan area markers
    extraLandmarks.forEach((lm) => {
      const lat = Number(lm.lat);
      const lng = Number(lm.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

      const badgeColor = lm.kind === 'caravan' ? '#123524' : '#85550B';
      const icon = L.divIcon({
        className: 'custom-live-pin-wrap',
        html: `<div class="live-marker-pin" style="background:${badgeColor}; color:${badgeColor}; width:15px; height:15px; border-radius:5px;"></div>`,
        iconSize: [15, 15],
        iconAnchor: [7, 7]
      });

      const marker = L.marker([lat, lng], { icon }).addTo(map);
      marker.bindPopup(`
        <div style="font-family: Inter, sans-serif; min-width: 185px;">
          <div style="font-family: 'IBM Plex Mono', monospace; font-size: 10px; text-transform: uppercase; color: ${badgeColor}; font-weight: 700;">${escapeHTML(lm.tag || 'PUNTO MUNICIPAL')}</div>
          <div style="font-weight: 700; font-size: 13px; margin: 2px 0 4px; color: #1D1B16;">${escapeHTML(lm.name)}</div>
          <div style="font-size: 12px; color: #4A4741;">${escapeHTML(lm.subtitle || '')}</div>
        </div>
      `);
      markersById.set(lm.id, marker);
    });

    if (onPickCoords) {
      let pickMarker = null;
      map.on('click', (e) => {
        const { lat, lng } = e.latlng;
        if (pickMarker) map.removeLayer(pickMarker);
        pickMarker = L.circleMarker([lat, lng], {
          radius: 8,
          color: '#1B4332',
          fillColor: '#A53C17',
          fillOpacity: 0.9
        }).addTo(map);
        onPickCoords(Number(lat.toFixed(6)), Number(lng.toFixed(6)));
      });
    }

    this.instances.set(containerId, map);
    this.markerRegistry.set(containerId, markersById);

    const safeInvalidate = () => {
      if (this.instances.get(containerId) === map && el.isConnected) {
        map.invalidateSize({ animate: false });
      }
    };

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => safeInvalidate());
      ro.observe(el);
      this.observers.set(containerId, ro);
    }

    requestAnimationFrame(safeInvalidate);
    setTimeout(safeInvalidate, 120);
    setTimeout(safeInvalidate, 420);

    return map;
  },

  focusMarker(containerId, itemId, lat, lng, zoom = 17) {
    const map = this.instances.get(containerId);
    if (!map) return;
    if (Number.isFinite(Number(lat)) && Number.isFinite(Number(lng))) {
      map.setView([Number(lat), Number(lng)], zoom, { animate: true });
    }
    const markers = this.markerRegistry.get(containerId);
    const marker = markers?.get(itemId);
    if (marker) {
      marker.openPopup();
    }
  },

  destroyOne(containerId) {
    if (this.observers.has(containerId)) {
      this.observers.get(containerId).disconnect();
      this.observers.delete(containerId);
    }
    if (this.instances.has(containerId)) {
      this.instances.get(containerId).remove();
      this.instances.delete(containerId);
    }
    this.markerRegistry.delete(containerId);
  },

  destroyAll() {
    for (const id of Array.from(this.instances.keys())) {
      this.destroyOne(id);
    }
  }
};
