/**
 * Live Cloud Database Incident Service (D1 SQL + Offline Rural Queue)
 */

import { ApiClient } from './apiClient.js';
import { store } from '../state/store.js';
import { Helpers } from '../utils/helpers.js';
import { OfflineQueue } from '../utils/offlineQueue.js';
import { NotificationService } from './notificationService.js';
import { AuditService } from './auditService.js';

let pollTimer = null;
let lastIncidentsSignature = '';

export const IncidentService = {
  async loadRemote() {
    try {
      const { incidents } = await ApiClient.request('/api/incidents');
      if (Array.isArray(incidents) && incidents.length > 0) {
        const nextSignature = JSON.stringify(incidents);
        if (nextSignature !== lastIncidentsSignature) {
          lastIncidentsSignature = nextSignature;
          store.setState({ incidents, dbConnected: true });
        } else if (!store.getState().dbConnected) {
          store.setState({ dbConnected: true });
        }
      }
    } catch (err) {
      console.warn('Using cached local incidents:', err.message);
    }
  },

  subscribeRealtime() {
    this.loadRemote();
    if (pollTimer) clearInterval(pollTimer);
    pollTimer = setInterval(() => {
      if (navigator.onLine && document.visibilityState === 'visible') {
        this.loadRemote();
      }
    }, 25000);
  },

  findDuplicates(lat, lng, category, maxDistanceMeters = 50) {
    const active = store.getState().incidents.filter(
      (inc) => !['resuelta', 'cerrada'].includes(inc.status) && typeof inc.lat === 'number' && typeof inc.lng === 'number'
    );

    const matches = [];
    for (const inc of active) {
      const distance = Helpers.calculateDistance(lat, lng, inc.lat, inc.lng);
      if (distance <= maxDistanceMeters) {
        matches.push({
          incident: inc,
          distanceMeters: distance,
          sameCategory: inc.category === category
        });
      }
    }
    return matches.sort((a, b) => a.distanceMeters - b.distanceMeters);
  },

  calculatePriorityScore(urgency, categoryId, adherentsCount = 1) {
    const urgencyWeights = { urgente: 100, alta: 75, media: 45, baja: 20 };
    const urgencyScore = urgencyWeights[urgency] || 45;
    const category = store.getState().categories.find((c) => c.id === categoryId);
    const categoryRiskScore = (category ? category.riskFactor : 2) * 20;
    const adherentsScore = Math.min(adherentsCount * 10, 100);
    const score = Math.round(urgencyScore * 0.4 + categoryRiskScore * 0.3 + adherentsScore * 0.2 + 5);
    return Math.min(Math.max(score, 10), 100);
  },

  async createIncident(data, photoBlobs = []) {
    const user = store.getState().currentUser;
    if (!user) {
      throw new Error('Inicia sesión primero para registrar tu incidencia.');
    }

    const trackingCode = Helpers.generateTrackingCode();
    const cat = store.getState().categories.find((c) => c.id === data.category);
    const priorityScore = this.calculatePriorityScore(data.urgency, data.category, 1);
    const compressedDataUrls = await Promise.all(photoBlobs.slice(0, 2).map((b) => Helpers.blobToDataURL(b)));

    if (!navigator.onLine) {
      await OfflineQueue.enqueue({ ...data, trackingCode, images: compressedDataUrls });
      const pending = await OfflineQueue.list();
      store.setState({ pendingOfflineCount: pending.length });
      NotificationService.showToast(
        'Guardada sin cobertura',
        `La incidencia ${trackingCode} se enviará automáticamente cuando recuperes señal.`,
        'warning'
      );
      return { trackingCode, offline: true };
    }

    const { incident } = await ApiClient.request('/api/incidents', {
      method: 'POST',
      body: {
        trackingCode,
        title: data.title.trim(),
        description: data.description.trim(),
        category: data.category || 'vias',
        urgency: data.urgency || 'media',
        priorityScore,
        assignedDepartmentId: cat ? cat.departmentId : 'dep-vias',
        address: (data.address || 'Cumbres Mayores').trim(),
        lat: Number(data.lat),
        lng: Number(data.lng),
        images: compressedDataUrls
      }
    });

    store.setState((prev) => ({
      ...prev,
      incidents: [incident, ...prev.incidents.filter((i) => i.id !== incident.id)]
    }));
    NotificationService.showToast('Incidencia registrada', `Código de seguimiento: ${incident.trackingCode}`, 'success');
    return incident;
  },

  async syncOfflineQueue() {
    if (!navigator.onLine || !store.getState().currentUser) return;
    const pending = await OfflineQueue.list();
    for (const item of pending) {
      try {
        await ApiClient.request('/api/incidents', {
          method: 'POST',
          body: item
        });
        await OfflineQueue.remove(item.localId);
      } catch (err) {
        console.warn('Offline sync retry later:', err.message);
      }
    }
    const remaining = await OfflineQueue.list();
    store.setState({ pendingOfflineCount: remaining.length });
    if (pending.length > remaining.length) {
      await this.loadRemote();
    }
  },

  async toggleAdherence(incidentId, onRequireAuth = null) {
    const user = store.getState().currentUser;
    if (!user) {
      if (onRequireAuth) onRequireAuth();
      else NotificationService.showToast('Inicia sesión', 'Entra con tu cuenta para apoyar una incidencia.', 'info');
      return null;
    }

    const { incident, joined } = await ApiClient.request(`/api/incidents/${encodeURIComponent(incidentId)}/support`, {
      method: 'POST'
    });

    store.setState((prev) => ({
      ...prev,
      incidents: prev.incidents.map((i) => (i.id === incidentId ? incident : i))
    }));

    NotificationService.showToast(
      joined ? 'Te has sumado a la incidencia' : 'Apoyo retirado',
      joined ? 'Tu apoyo incrementa su visibilidad vecinal.' : 'Has retirado tu apoyo de esta incidencia.',
      'success'
    );
    return joined;
  },

  async updateStatus(incidentId, newStatus, notes = '', resolutionBlob = null) {
    let resolutionImage = null;
    if (resolutionBlob) {
      resolutionImage = await Helpers.blobToDataURL(resolutionBlob);
    }

    const { incident } = await ApiClient.request(`/api/incidents/${encodeURIComponent(incidentId)}/status`, {
      method: 'PATCH',
      body: {
        status: newStatus,
        resolutionNotes: notes,
        ...(resolutionImage ? { resolutionImage } : {})
      }
    });

    store.setState((prev) => ({
      ...prev,
      incidents: prev.incidents.map((i) => (i.id === incidentId ? incident : i))
    }));

    await AuditService.loadRemote();
    NotificationService.showToast('Estado actualizado', `${incident.trackingCode} → ${newStatus.replace('_', ' ')}`, 'success');
    return incident;
  },

  getTransparencyMetrics() {
    const list = store.getState().incidents;
    const total = list.length;
    const resolved = list.filter((i) => ['resuelta', 'cerrada'].includes(i.status));
    const rate = total > 0 ? Math.round((resolved.length / total) * 100) : 0;

    let avgDays = 3.1;
    const durations = resolved
      .filter((i) => i.createdAt && (i.resolvedAt || i.updatedAt))
      .map((i) => (new Date(i.resolvedAt || i.updatedAt) - new Date(i.createdAt)) / 86400000)
      .filter((d) => d >= 0 && d < 365);

    if (durations.length > 0) {
      avgDays = Number((durations.reduce((a, b) => a + b, 0) / durations.length).toFixed(1));
    }

    return {
      total,
      resolvedCount: resolved.length,
      activeCount: total - resolved.length,
      rate,
      avgDays
    };
  }
};
