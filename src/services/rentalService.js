/**
 * Servicio Cloud «Alquila en Cumbres» — Viviendas particulares para fiestas y escapadas
 * Conectado a la base de datos SQL en vivo (tabla `rentals`), con subida de hasta 10 fotografías comprimidas.
 */

import { ApiClient } from './apiClient.js';
import { store } from '../state/store.js';
import { Helpers } from '../utils/helpers.js';
import { NotificationService } from './notificationService.js';

export const MAX_RENTAL_PHOTOS = 10;

let rentalPollTimer = null;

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

  async loadRemote() {
    try {
      const { rentals } = await ApiClient.request('/api/rentals');
      if (Array.isArray(rentals)) {
        store.setState({ rentals });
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

    const compressedImages = await Promise.all(
      photoBlobs.slice(0, MAX_RENTAL_PHOTOS).map((blob) => Helpers.blobToDataURL(blob))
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
        images: compressedImages
      }
    });

    store.setState((prev) => ({
      ...prev,
      rentals: [rental, ...prev.rentals.filter((r) => r.id !== rental.id)]
    }));

    NotificationService.showToast(
      'Vivienda publicada',
      'Tu anuncio ya está visible en «Alquila en Cumbres».',
      'success'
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
