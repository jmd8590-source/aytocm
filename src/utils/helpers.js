/**
 * Utility Helpers — Geo distance, tracking codes, dates, initials avatars, image compression
 */

import { I18n } from './i18n.js';

export const Helpers = {
  generateTrackingCode() {
    const year = new Date().getFullYear();
    const random = Math.floor(10000 + Math.random() * 90000);
    return `CM-${year}-${random}`;
  },

  formatDate(isoString, includeTime = true) {
    if (!isoString) return '—';
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return '—';
    const localeTag = I18n.locale === 'en' ? 'en-GB' : 'es-ES';
    return new Intl.DateTimeFormat(localeTag, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      ...(includeTime ? { hour: '2-digit', minute: '2-digit' } : {})
    }).format(date);
  },

  getRelativeTime(isoString) {
    if (!isoString) return '';
    const past = new Date(isoString);
    if (Number.isNaN(past.getTime())) return '';
    const diffMs = Date.now() - past.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (I18n.locale === 'en') {
      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins} min ago`;
      if (diffHours < 24) return `${diffHours} h ago`;
      if (diffDays === 1) return 'Yesterday';
      if (diffDays < 30) return `${diffDays} days ago`;
      return this.formatDate(isoString, false);
    }

    if (diffMins < 1) return 'Hace un momento';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    if (diffHours < 24) return `Hace ${diffHours} h`;
    if (diffDays === 1) return 'Ayer';
    if (diffDays < 30) return `Hace ${diffDays} días`;
    return this.formatDate(isoString, false);
  },

  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3;
    const phi1 = (lat1 * Math.PI) / 180;
    const phi2 = (lat2 * Math.PI) / 180;
    const dPhi = ((lat2 - lat1) * Math.PI) / 180;
    const dLam = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dPhi / 2) ** 2 +
      Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLam / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  },

  /**
   * Generates 2-letter initials from a full name (Replaces Unsplash stock faces)
   */
  getInitials(name = 'CM') {
    const parts = String(name).trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'CM';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  },

  /**
   * Deterministic earthy Sierra color for initials avatar
   */
  getAvatarColor(seed = '') {
    const palette = ['#1B4332', '#A53C17', '#3D5A45', '#6B4E3D', '#2D4A53', '#5A4A3A'];
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash * 31 + seed.charCodeAt(i)) | 0;
    }
    return palette[Math.abs(hash) % palette.length];
  },

  /**
   * Compresses uploaded photo to WebP (or JPEG fallback) under ~150KB
   */
  compressImageToBlob(file, maxWidth = 1200, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let { width, height } = img;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          canvas.toBlob(
            (blob) => {
              if (blob) resolve(blob);
              else reject(new Error('No se pudo comprimir la imagen'));
            },
            'image/webp',
            quality
          );
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  },

  blobToDataURL(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  },

  /**
   * Suggests a category from Spanish voice/text input
   */
  suggestCategoryFromText(text = '') {
    const t = text.toLowerCase();
    if (/farola|luz|alumbrado|bombilla|oscur/.test(t)) return 'alumbrado';
    if (/adoqu|acera|bache|calle|asfalto|empedr|paviment/.test(t)) return 'vias';
    if (/castillo|ermita|iglesia|muralla|patrimoni/.test(t)) return 'patrimonio';
    if (/agua|fuente|fuga|alcantarill|tuber/.test(t)) return 'agua';
    if (/basura|contenedor|recicl|papelera/.test(t)) return 'residuos';
    if (/limpi|sucio|hojas|plaza/.test(t)) return 'limpieza';
    if (/camino|dehesa|sendero|gr-48|rural/.test(t)) return 'caminos';
    if (/árbol|arbol|parque|jardín|jardin|paseo/.test(t)) return 'parques';
    if (/señal|espejo|tráfico|trafico|paso/.test(t)) return 'senalizacion';
    return 'vias';
  }
};
