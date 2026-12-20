/**
 * Servicio Cloud «Alquila en Cumbres» — Viviendas particulares para fiestas y escapadas
 * - Subida desacoplada de hasta 10 fotografías comprimidas vía `/api/media/upload` (Cloudflare R2 / D1 Media cacheado)
 * - Gestión de disponibilidad (`disponible` / `ocupada`), verificación por la Corporación y reportes ciudadanos
 */

import { ApiClient } from './apiClient.js';
import { store } from '../state/store.js';
import { Helpers } from '../utils/helpers.js';
import { NotificationService } from './notificationService.js';

export const MAX_RENTAL_PHOTOS = 10;

let rentalPollTimer = null;
let lastRentalsSignature = '';

export const RentalService = {
  validateRentalPayload(data, photoCount = 0) {
    if (photoCount > MAX_RENTAL_PHOTOS) {
      throw new Error(`Solo se permite subir un máximo de ${MAX_RENTAL_PHOTOS} fotografías por vivienda.`);
    }
    if (photoCount < 1) {
      throw new Error('Añade al menos 1 fotografía real de la vivienda (máximo 10).');
    }
    if (!data.title || String(data.title).trim().length < 4) {
      throw new Error('Escribe un título descriptivo para la vivienda.');
    }
    if (!data.priceLabel || String(data.priceLabel).trim().length < 2) {
      throw new Error('Indica el precio orientativo o condiciones (ej. 110 € / noche).');
    }
    if (!data.description || String(data.description).trim().length < 25) {
      throw new Error('Escribe una descripción detallada de la casa (estancias, equipamiento, precio y normas).');
    }
    if (!String(data.contactPhone || '').trim() && !String(data.contactEmail || '').trim()) {
      throw new Error('Facilita al menos un teléfono / WhatsApp o correo electrónico de contacto.');
    }
    return true;
  },

  async uploadPhotoBlob(blob) {
    const dataUrl = await Helpers.blobToDataURL(blob);
    try {
      const { url } = await ApiClient.request('/api/media/upload', {
        method: 'POST',
        body: { dataUrl }
      });
      return url || dataUrl;
    } catch {
      return dataUrl;
    }
  },

  async loadRemote() {
    try {
      const { rentals } = await ApiClient.request('/api/rentals');
      if (Array.isArray(rentals)) {
        const nextSignature = JSON.stringify(rentals);
        if (nextSignature !== lastRentalsSignature) {
          lastRentalsSignature = nextSignature;
          store.setState({ rentals });
        }
      }
    } catch (err) {
      console.warn('Usando catálogo local de alquileres:', err.message);
    }
  },

  subscribeRealtime() {
    this.loadRemote();
    if (rentalPollTimer) clearInterval(rentalPollTimer);
    rentalPollTimer = setInterval(() => {
      if (navigator.onLine && document.visibilityState === 'visible') {
        this.loadRemote();
      }
    }, 35000);
  },

  async createRental(data, photoBlobs = []) {
    const user = store.getState().currentUser;
    if (!user) {
      throw new Error('Inicia sesión o regístrate como vecino para publicar tu vivienda.');
    }

    this.validateRentalPayload(data, photoBlobs.length);

    // Upload photos to decoupled edge media storage (R2 / D1 Media with immutable cache headers)
    const uploadedUrls = await Promise.all(
      photoBlobs.slice(0, MAX_RENTAL_PHOTOS).map((blob) => this.uploadPhotoBlob(blob))
    );

    const { rental } = await ApiClient.request('/api/rentals', {
      method: 'POST',
      body: {
        title: String(data.title).trim(),
        zone: String(data.zone || 'Casco urbano de Cumbres Mayores').trim(),
        priceLabel: String(data.priceLabel).trim(),
        capacity: Number(data.capacity) || 4,
        bedrooms: Number(data.bedrooms) || 2,
        contactPhone: String(data.contactPhone || '').trim(),
        contactEmail: String(data.contactEmail || '').trim(),
        availabilityTag: String(data.availabilityTag || 'Fiestas, puentes y escapadas').trim(),
        description: String(data.description).trim(),
        images: uploadedUrls
      }
    });

    store.setState((prev) => ({
      ...prev,
      rentals: [rental, ...prev.rentals.filter((r) => r.id !== rental.id)]
    }));

    NotificationService.showToast(
      'Vivienda publicada',
      'Tu anuncio y sus fotografías ya están visibles en «Alquila en Cumbres».',
      'success'
    );
    return rental;
  },

  async toggleAvailability(rentalId, availabilityStatus) {
    const { rental } = await ApiClient.request(`/api/rentals/${encodeURIComponent(rentalId)}/status`, {
      method: 'PATCH',
      body: { availabilityStatus }
    });
    store.setState((prev) => ({
      ...prev,
      rentals: prev.rentals.map((r) => (r.id === rentalId ? rental : r))
    }));
    NotificationService.showToast(
      availabilityStatus === 'ocupada' ? 'Marcada como ocupada' : 'Marcada como disponible',
      availabilityStatus === 'ocupada'
        ? 'Los visitantes verán que ya está ocupada en estas fechas.'
        : 'La vivienda vuelve a mostrarse como disponible.',
      'success'
    );
    return rental;
  },

  async toggleVerified(rentalId, verified) {
    const { rental } = await ApiClient.request(`/api/rentals/${encodeURIComponent(rentalId)}/verify`, {
      method: 'PATCH',
      body: { verified }
    });
    store.setState((prev) => ({
      ...prev,
      rentals: prev.rentals.map((r) => (r.id === rentalId ? rental : r))
    }));
    NotificationService.showToast(
      verified ? 'Vivienda verificada' : 'Verificación retirada',
      verified
        ? 'El anuncio luce ahora el sello de verificación municipal.'
        : 'Se ha retirado el sello de verificación.',
      'info'
    );
    return rental;
  },

  async reportRental(rentalId, reason = '') {
    const { rental } = await ApiClient.request(`/api/rentals/${encodeURIComponent(rentalId)}/report`, {
      method: 'POST',
      body: { reason }
    });
    store.setState((prev) => ({
      ...prev,
      rentals: prev.rentals.map((r) => (r.id === rentalId ? rental : r))
    }));
    NotificationService.showToast(
      'Aviso de revisión enviado',
      'La Corporación del Ayuntamiento revisará este anuncio.',
      'info'
    );
    return rental;
  },

  async deleteRental(rentalId) {
    await ApiClient.request(`/api/rentals/${encodeURIComponent(rentalId)}`, {
      method: 'DELETE'
    });

    store.setState((prev) => ({
      ...prev,
      rentals: prev.rentals.filter((r) => r.id !== rentalId)
    }));

    NotificationService.showToast('Anuncio retirado', 'La vivienda se ha eliminado del tablón.', 'info');
  }
};
