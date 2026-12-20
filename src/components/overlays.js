/**
 * Global Overlays:
 * 1. Top-Right Guided Tour ("Guía rápida") — Audit Pauta
 * 2. Accessibility Panel (Text zoom, High contrast, Reduced motion, Wide spacing) — Audit A-11
 * 3. RGPD Cookie / Storage Consent Banner (Equal Reject & Accept buttons) + Privacy/Legal Modal — Audit A-10
 */

import { html, renderHTML } from '../utils/security.js';
import { Icons } from '../utils/icons.js';

const TOUR_STEPS = [
  {
    title: 'Portada sin barreras',
    body: 'Entras directamente al Portal del Ciudadano de Cumbres Mayores: puedes consultar el mapa en vivo, los bandos del pueblo y seguir cualquier código (como CM-2026-00481) sin necesidad de registro previo.'
  },
  {
    title: 'Avisar de incidencia en cualquier punto',
    body: 'En «Avisar de incidencia» puedes elegir el tipo de aviso (o agregar tu propia opción), subir fotos o dictar por voz. Si otro vecino ya avisó a menos de 50 metros, te proponemos sumarte en un toque.'
  },
  {
    title: 'Senderos, Alquila en Cumbres y Patrimonio',
    body: 'Consulta los senderos oficiales de Cumbres Mayores, el tablón vecinal de casas en alquiler para fiestas (junto al Área gratuita de Caravanas «El Cercao Largo») y el Paseo Patrimonial con fotos reales.'
  },
  {
    title: 'Ajustes de cuenta, lectura cómoda y modo noche',
    body: 'En el menú superior dispones de «Ajustes» para cambiar tu nombre, contraseña o datos personales, además de ampliar el tamaño de letra hasta un 130 % o activar el modo oscuro serrano.'
  }
];

export const Overlays = {
  tourStep: -1,
  a11yOpen: false,

  startTour(container) {
    this.tourStep = 0;
    this.renderTour(container);
  },

  renderTour(container) {
    if (!container) return;
    if (this.tourStep < 0 || this.tourStep >= TOUR_STEPS.length) {
      container.innerHTML = '';
      return;
    }
    const step = TOUR_STEPS[this.tourStep];
    renderHTML(
      container,
      html`
        <aside class="tour-card" role="dialog" aria-label="Guía rápida del portal">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
            <span class="kicker">GUÍA RÁPIDA · ${this.tourStep + 1} / ${TOUR_STEPS.length}</span>
            <button type="button" class="btn btn-ghost btn-sm" id="tour-close" aria-label="Cerrar guía">${Icons.svg('close', 16)}</button>
          </div>
          <h3 style="margin-bottom:0.4rem;">${step.title}</h3>
          <p style="font-size:0.86rem; margin-bottom:1rem;">${step.body}</p>
          <div style="display:flex; justify-content:space-between; gap:0.5rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="tour-prev" ${this.tourStep === 0 ? 'disabled' : ''}>Anterior</button>
            <button type="button" class="btn btn-primary btn-sm" id="tour-next">
              ${this.tourStep === TOUR_STEPS.length - 1 ? 'Finalizar' : 'Siguiente'}
            </button>
          </div>
        </aside>
      `
    );

    container.querySelector('#tour-close')?.addEventListener('click', () => {
      this.tourStep = -1;
      this.renderTour(container);
    });
    container.querySelector('#tour-prev')?.addEventListener('click', () => {
      this.tourStep = Math.max(0, this.tourStep - 1);
      this.renderTour(container);
    });
    container.querySelector('#tour-next')?.addEventListener('click', () => {
      this.tourStep = this.tourStep === TOUR_STEPS.length - 1 ? -1 : this.tourStep + 1;
      this.renderTour(container);
    });
  },

  toggleA11yPanel(container) {
    this.a11yOpen = !this.a11yOpen;
    this.renderA11yPanel(container);
  },

  renderA11yPanel(container) {
    if (!container) return;
    if (!this.a11yOpen) {
      container.innerHTML = '';
      return;
    }

    const root = document.documentElement;
    const scale = root.dataset.fontScale || '100';
    const highContrast = root.dataset.contrast === 'high';
    const reducedMotion = root.dataset.reducedMotion === 'true';
    const wideSpacing = root.dataset.wideSpacing === 'true';

    renderHTML(
      container,
      html`
        <aside class="a11y-panel" role="dialog" aria-label="Panel de accesibilidad">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem;">
            <h3 style="font-size:1rem;">Accesibilidad</h3>
            <button type="button" class="btn btn-ghost btn-sm" id="a11y-close" aria-label="Cerrar panel">${Icons.svg('close', 16)}</button>
          </div>

          <div class="form-group">
            <span class="form-label">Tamaño de texto</span>
            <div style="display:flex; gap:0.4rem;">
              <button type="button" class="btn btn-sm ${scale === '100' ? 'btn-primary' : 'btn-secondary'}" data-a11y-scale="100">100%</button>
              <button type="button" class="btn btn-sm ${scale === '115' ? 'btn-primary' : 'btn-secondary'}" data-a11y-scale="115">115%</button>
              <button type="button" class="btn btn-sm ${scale === '130' ? 'btn-primary' : 'btn-secondary'}" data-a11y-scale="130">130%</button>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:0.65rem;">
            <label class="checkbox-row" for="a11y-contrast">
              <input id="a11y-contrast" type="checkbox" ${highContrast ? 'checked' : ''} />
              <span>Alto contraste</span>
            </label>
            <label class="checkbox-row" for="a11y-motion">
              <input id="a11y-motion" type="checkbox" ${reducedMotion ? 'checked' : ''} />
              <span>Reducir animaciones</span>
            </label>
            <label class="checkbox-row" for="a11y-spacing">
              <input id="a11y-spacing" type="checkbox" ${wideSpacing ? 'checked' : ''} />
              <span>Espaciado de lectura amplio</span>
            </label>
          </div>
        </aside>
      `
    );

    container.querySelector('#a11y-close')?.addEventListener('click', () => {
      this.a11yOpen = false;
      this.renderA11yPanel(container);
    });
    container.querySelectorAll('[data-a11y-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        root.dataset.fontScale = btn.dataset.a11yScale;
        localStorage.setItem('cm_a11y_scale', btn.dataset.a11yScale);
        this.renderA11yPanel(container);
      });
    });
    container.querySelector('#a11y-contrast')?.addEventListener('change', (e) => {
      root.dataset.contrast = e.target.checked ? 'high' : 'normal';
      localStorage.setItem('cm_a11y_contrast', root.dataset.contrast);
    });
    container.querySelector('#a11y-motion')?.addEventListener('change', (e) => {
      root.dataset.reducedMotion = e.target.checked ? 'true' : 'false';
      localStorage.setItem('cm_a11y_motion', root.dataset.reducedMotion);
    });
    container.querySelector('#a11y-spacing')?.addEventListener('change', (e) => {
      root.dataset.wideSpacing = e.target.checked ? 'true' : 'false';
      localStorage.setItem('cm_a11y_spacing', root.dataset.wideSpacing);
    });
  },

  restoreA11yPreferences() {
    const root = document.documentElement;
    const scale = localStorage.getItem('cm_a11y_scale');
    const contrast = localStorage.getItem('cm_a11y_contrast');
    const motion = localStorage.getItem('cm_a11y_motion');
    const spacing = localStorage.getItem('cm_a11y_spacing');
    if (scale) root.dataset.fontScale = scale;
    if (contrast) root.dataset.contrast = contrast;
    if (motion) root.dataset.reducedMotion = motion;
    if (spacing) root.dataset.wideSpacing = spacing;
  },

  renderCookieBanner(container, { onOpenLegal }) {
    if (!container) return;
    if (localStorage.getItem('cm_cookie_consent')) {
      container.innerHTML = '';
      return;
    }

    renderHTML(
      container,
      html`
        <div class="cookie-banner" role="region" aria-label="Aviso de cookies y almacenamiento local">
          <div style="flex:1; min-width:240px;">
            <strong style="display:block; margin-bottom:0.2rem;">Privacidad y almacenamiento local</strong>
            <p style="font-size:0.82rem;">
              Utilizamos almacenamiento técnico esencial para tu sesión cifrada, el modo sin cobertura y tus preferencias de idioma y accesibilidad. No usamos rastreadores publicitarios.
              <button type="button" class="sidebar-legal-btn" id="cookie-privacy-link">Política de privacidad</button>
            </p>
          </div>
          <div class="cookie-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="cookie-reject">Rechazar opcionales</button>
            <button type="button" class="btn btn-primary btn-sm" id="cookie-accept">Aceptar</button>
          </div>
        </div>
      `
    );

    container.querySelector('#cookie-privacy-link')?.addEventListener('click', () => onOpenLegal('privacy'));
    container.querySelector('#cookie-reject')?.addEventListener('click', () => {
      localStorage.setItem('cm_cookie_consent', 'essential_only');
      container.innerHTML = '';
    });
    container.querySelector('#cookie-accept')?.addEventListener('click', () => {
      localStorage.setItem('cm_cookie_consent', 'accepted');
      container.innerHTML = '';
    });
  },

  openLegalModal(type, dialogEl) {
    if (!dialogEl) return;
    const isPrivacy = type === 'privacy';
    renderHTML(
      dialogEl,
      html`
        <div class="dialog-inner">
          <div class="dialog-header">
            <h2 style="font-size:1.25rem;">${isPrivacy ? 'Política de Privacidad (RGPD)' : 'Aviso Legal y Carácter de Demostración'}</h2>
            <button type="button" class="btn btn-ghost btn-sm" id="legal-close-top" aria-label="Cerrar">${Icons.svg('close', 18)}</button>
          </div>
          <div class="dialog-body" style="display:flex; flex-direction:column; gap:0.85rem; font-size:0.88rem;">
            ${isPrivacy
              ? html`
                  <p><strong>Responsable del prototipo:</strong> Proyecto de demostración técnica para gestión vecinal en Cumbres Mayores (Huelva). No pertenece oficialmente al Ayuntamiento de Cumbres Mayores.</p>
                  <p><strong>Datos tratados:</strong> Nombre, correo electrónico, teléfono opcional y fotografías de incidencias o viviendas en alquiler que tú decidas publicar. Se almacenan en nuestra base de datos SQL aislada (Cloudflare D1) con contraseñas protegidas mediante PBKDF2-SHA256 y control de acceso por rol en servidor.</p>
                  <p><strong>Finalidad y minimización:</strong> Los avisos públicos de incidencias solo muestran el primer nombre y la ubicación del desperfecto, nunca tu correo electrónico ni tu teléfono. Puedes modificar tus datos o contraseña en cualquier momento desde el botón «Ajustes» del menú superior.</p>
                  <p><strong>Derechos:</strong> Puedes solicitar acceso, rectificación o supresión de tu cuenta y datos en cualquier momento cerrando o eliminando tu perfil.</p>
                `
              : html`
                  <p><strong>Aviso importante:</strong> Esta aplicación web es una <em>propuesta de demostración</em> y no constituye el portal oficial del Excmo. Ayuntamiento de Cumbres Mayores.</p>
                  <p>Los avisos enviados en este entorno sirven para demostrar el funcionamiento técnico en tiempo real (mapa vivo, trazabilidad, comparativa antes/después y gestión por departamentos).</p>
                  <p>Para trámites administrativos oficiales, dirígete a la sede electrónica oficial del Ayuntamiento de Cumbres Mayores.</p>
                `}
          </div>
          <div class="dialog-footer">
            <button type="button" class="btn btn-primary btn-sm" id="legal-close-bottom">Entendido</button>
          </div>
        </div>
      `
    );

    const close = () => dialogEl.close();
    dialogEl.querySelector('#legal-close-top')?.addEventListener('click', close);
    dialogEl.querySelector('#legal-close-bottom')?.addEventListener('click', close);
    if (!dialogEl.open) dialogEl.showModal();
  }
};
