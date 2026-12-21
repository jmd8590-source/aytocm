/**
 * Global Overlays:
 * 1. Top-Right Guided Tour ("Guía rápida") — Audit Pauta
 * 2. Accessibility Panel (Text zoom, High contrast, Reduced motion, Wide spacing) — Audit A-11
 * 3. RGPD Cookie / Storage Consent Banner (Equal Reject & Accept buttons) + Privacy/Legal Modal — Audit A-10
 */

import { html, renderHTML } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { I18n } from '../utils/i18n.js';

function getTourSteps() {
  return [
    { title: I18n.t('tour_1_title'), body: I18n.t('tour_1_body') },
    { title: I18n.t('tour_2_title'), body: I18n.t('tour_2_body') },
    { title: I18n.t('tour_3_title'), body: I18n.t('tour_3_body') },
    { title: I18n.t('tour_4_title'), body: I18n.t('tour_4_body') }
  ];
}

export const Overlays = {
  tourStep: -1,
  a11yOpen: false,

  startTour(container) {
    this.tourStep = 0;
    this.renderTour(container);
  },

  renderTour(container) {
    if (!container) return;
    const steps = getTourSteps();
    if (this.tourStep < 0 || this.tourStep >= steps.length) {
      container.innerHTML = '';
      return;
    }
    const step = steps[this.tourStep];
    renderHTML(
      container,
      html`
        <aside class="tour-card" role="dialog" aria-label="${I18n.t('btn_tour')}">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
            <span class="kicker">${I18n.t('tour_label', { step: this.tourStep + 1, total: steps.length })}</span>
            <button type="button" class="btn btn-ghost btn-sm" id="tour-close" aria-label="${I18n.t('tour_close')}">${Icons.svg('close', 16)}</button>
          </div>
          <h3 style="margin-bottom:0.4rem;">${step.title}</h3>
          <p style="font-size:0.86rem; margin-bottom:1rem;">${step.body}</p>
          <div style="display:flex; justify-content:space-between; gap:0.5rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="tour-prev" ${this.tourStep === 0 ? 'disabled' : ''}>${I18n.t('tour_prev')}</button>
            <button type="button" class="btn btn-primary btn-sm" id="tour-next">
              ${this.tourStep === steps.length - 1 ? I18n.t('tour_finish') : I18n.t('tour_next')}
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
      this.tourStep = this.tourStep === getTourSteps().length - 1 ? -1 : this.tourStep + 1;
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
        <aside class="a11y-panel" role="dialog" aria-label="${I18n.t('a11y_title')}">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem;">
            <h3 style="font-size:1rem;">${I18n.t('a11y_title')}</h3>
            <button type="button" class="btn btn-ghost btn-sm" id="a11y-close" aria-label="${I18n.t('a11y_close')}">${Icons.svg('close', 16)}</button>
          </div>

          <div class="form-group">
            <span class="form-label">${I18n.t('a11y_font_size')}</span>
            <div style="display:flex; gap:0.4rem;">
              <button type="button" class="btn btn-sm ${scale === '100' ? 'btn-primary' : 'btn-secondary'}" data-a11y-scale="100">100%</button>
              <button type="button" class="btn btn-sm ${scale === '115' ? 'btn-primary' : 'btn-secondary'}" data-a11y-scale="115">115%</button>
              <button type="button" class="btn btn-sm ${scale === '130' ? 'btn-primary' : 'btn-secondary'}" data-a11y-scale="130">130%</button>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:0.65rem;">
            <label class="checkbox-row" for="a11y-contrast">
              <input id="a11y-contrast" type="checkbox" ${highContrast ? 'checked' : ''} />
              <span>${I18n.t('a11y_contrast')}</span>
            </label>
            <label class="checkbox-row" for="a11y-motion">
              <input id="a11y-motion" type="checkbox" ${reducedMotion ? 'checked' : ''} />
              <span>${I18n.t('a11y_motion')}</span>
            </label>
            <label class="checkbox-row" for="a11y-spacing">
              <input id="a11y-spacing" type="checkbox" ${wideSpacing ? 'checked' : ''} />
              <span>${I18n.t('a11y_spacing')}</span>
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
        <div class="cookie-banner" role="region" aria-label="${I18n.t('cookie_title')}">
          <div style="flex:1; min-width:240px;">
            <strong style="display:block; margin-bottom:0.2rem;">${I18n.t('cookie_title')}</strong>
            <p style="font-size:0.82rem;">
              ${I18n.t('cookie_body')}
              <button type="button" class="sidebar-legal-btn" id="cookie-privacy-link">${I18n.t('cookie_policy')}</button>
            </p>
          </div>
          <div class="cookie-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="cookie-reject">${I18n.t('cookie_reject')}</button>
            <button type="button" class="btn btn-primary btn-sm" id="cookie-accept">${I18n.t('cookie_accept')}</button>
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
            <h2 style="font-size:1.25rem;">${isPrivacy ? I18n.t('legal_privacy_title') : I18n.t('legal_notice_title')}</h2>
            <button type="button" class="btn btn-ghost btn-sm" id="legal-close-top" aria-label="${I18n.t('inc_close')}">${Icons.svg('close', 18)}</button>
          </div>
          <div class="dialog-body" style="display:flex; flex-direction:column; gap:0.85rem; font-size:0.88rem;">
            ${isPrivacy
              ? html`
                  <p>${I18n.t('legal_privacy_p1')}</p>
                  <p>${I18n.t('legal_privacy_p2')}</p>
                  <p>${I18n.t('legal_privacy_p3')}</p>
                  <p>${I18n.t('legal_privacy_p4')}</p>
                `
              : html`
                  <p>${I18n.t('legal_notice_p1')}</p>
                  <p>${I18n.t('legal_notice_p2')}</p>
                  <p>${I18n.t('legal_notice_p3')}</p>
                `}
          </div>
          <div class="dialog-footer">
            <button type="button" class="btn btn-primary btn-sm" id="legal-close-bottom">${I18n.t('legal_ok')}</button>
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
