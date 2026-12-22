/**
 * Portal del Ciudadano de Cumbres Mayores — Master Router & View Transitions
 */

import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/views.css';

import { store } from './state/store.js';
import { html, renderHTML } from './utils/security.js';
import { Icons } from './utils/icons.js';
import { I18n } from './utils/i18n.js';
import { Helpers } from './utils/helpers.js';
import { AuthService } from './services/authService.js';
import { IncidentService } from './services/incidentService.js';
import { SuggestionService } from './services/suggestionService.js';
import { RentalService } from './services/rentalService.js';
import { AuditService } from './services/auditService.js';

import { AuthScreen } from './components/authScreen.js';
import { AccountSettingsModal } from './components/accountSettingsModal.js';
import { HomeView } from './components/homeView.js';
import { VillageView } from './components/villageView.js';
import { CultureView } from './components/cultureView.js';
import { TrailsView } from './components/trailsView.js';
import { RentalsView } from './components/rentalsView.js';
import { ClarityView } from './components/clarityView.js';
import { ReportWizard } from './components/reportWizard.js';
import { MapComponent } from './components/mapComponent.js';
import { MapView } from './components/mapView.js';
import { IncidentsView } from './components/incidentsView.js';
import { HeritageView } from './components/heritageView.js';
import { SuggestionBoard } from './components/suggestionBoard.js';
import { AdminDashboard } from './components/adminDashboard.js';
import { Overlays } from './components/overlays.js';

class CitizenPortalApp {
  constructor() {
    this.route = 'home';
    this.mobileDrawerOpen = false;
    this.desktopMenuOpen = false;
    this.desktopMenuPinned = false;
    this._desktopCloseTimer = null;
    this._pointerOnTrigger = false;
    this._pointerOnDropdown = false;
    this._lastIncidentsRef = null;
    this._lastSuggestionsRef = null;
    this._lastRentalsRef = null;
  }

  init() {
    I18n.init();
    this.applyTheme(store.getState().theme);
    Overlays.restoreA11yPreferences();
    this.injectStructuredData();
    this.registerServiceWorker();
    this.setupGlobalListeners();
    this.renderStaticChrome();
    this.renderTopbarUser();
    this.renderSidebarMenu();
    this.renderMobileMenuTrigger();
    this.renderCurrentRoute();

    this._lastIncidentsRef = store.getState().incidents;
    this._lastSuggestionsRef = store.getState().suggestions;
    this._lastRentalsRef = store.getState().rentals;

    Overlays.renderCookieBanner(document.getElementById('cookie-container'), {
      onOpenLegal: (type) => Overlays.openLegalModal(type, document.getElementById('app-dialog'))
    });

    IncidentService.subscribeRealtime();
    SuggestionService.subscribeRealtime();
    RentalService.subscribeRealtime();
    AuditService.subscribeRealtime();

    store.subscribe((state) => {
      this.renderTopbarUser();
      this.renderSidebarMenu();
      this.renderMobileMenuTrigger();
      if (this.mobileDrawerOpen) {
        this.renderMobileDrawer();
      }
      const dataChanged =
        state.incidents !== this._lastIncidentsRef ||
        state.suggestions !== this._lastSuggestionsRef ||
        state.rentals !== this._lastRentalsRef;
      if (dataChanged) {
        this._lastIncidentsRef = state.incidents;
        this._lastSuggestionsRef = state.suggestions;
        this._lastRentalsRef = state.rentals;
        if (this.route !== 'report' && this.route !== 'map' && !(this.route === 'rentals' && RentalsView.formOpen)) {
          this.renderCurrentRoute();
        }
      }
    });

    AuthService.init((user) => {
      if (user) {
        IncidentService.syncOfflineQueue();
      }
      this.renderTopbarUser();
      this.renderSidebarMenu();
      this.renderMobileMenuTrigger();
    });
  }

  injectStructuredData() {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Cumbres Mayores — Portal del Ciudadano',
      applicationCategory: 'CivicApplication',
      operatingSystem: 'Web',
      inLanguage: ['es', 'en'],
      description: 'Portal del Ciudadano de Cumbres Mayores (Huelva): incidencias, patrimonio, cultura, gastronomía ibérica y tradiciones.'
    });
    document.head.appendChild(script);
  }

  registerServiceWorker() {
    if ('serviceWorker' in navigator && import.meta.env.PROD) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('cm_theme', theme);
    }
  }

  toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    this.applyTheme(next);
    this.renderStaticChrome();
    if (this.mobileDrawerOpen) this.renderMobileDrawer();
  }

  switchLanguage(lang) {
    I18n.setLocale(lang);
    this.renderStaticChrome();
    this.renderSidebarMenu();
    this.renderMobileMenuTrigger();
    this.renderTopbarUser();
    if (this.mobileDrawerOpen) this.renderMobileDrawer();
    this.updateOnlineBanner();
    // Re-render open overlays simultaneously
    if (Overlays.tourStep >= 0) {
      Overlays.renderTour(document.getElementById('tour-container'));
    }
    if (Overlays.a11yOpen) {
      Overlays.renderA11yPanel(document.getElementById('a11y-container'));
    }
    Overlays.renderCookieBanner(document.getElementById('cookie-container'), {
      onOpenLegal: (type) => Overlays.openLegalModal(type, document.getElementById('app-dialog'))
    });
    this.renderCurrentRoute();
  }

  openAuthModal() {
    AuthScreen.openModal(document.getElementById('app-dialog'), {
      onSuccess: () => {
        this.renderTopbarUser();
        this.renderSidebarMenu();
        this.renderCurrentRoute();
      },
      onOpenLegal: (type) => Overlays.openLegalModal(type, document.getElementById('app-dialog'))
    });
  }

  openAccountSettingsModal() {
    AccountSettingsModal.open(document.getElementById('app-dialog'), {
      onUpdated: () => {
        this.renderTopbarUser();
        this.renderSidebarMenu();
        this.renderCurrentRoute();
      },
      onRequireLogin: () => this.openAuthModal(),
      onToggleTheme: () => this.toggleTheme()
    });
  }

  updateOnlineBanner() {
    const banner = document.getElementById('offline-banner');
    if (!banner) return;
    if (!navigator.onLine) {
      banner.hidden = false;
      renderHTML(
        banner,
        html`${Icons.svg('wifiOff', 16)} <span>${I18n.t('offline_banner')}</span>`
      );
    } else {
      banner.hidden = true;
      IncidentService.syncOfflineQueue();
    }
  }

  setupGlobalListeners() {
    const demoBar = document.getElementById('demo-notice-bar');
    if (demoBar && typeof sessionStorage !== 'undefined' && sessionStorage.getItem('cm_demo_bar_hidden') === '1') {
      demoBar.hidden = true;
    }
    document.getElementById('demo-bar-close')?.addEventListener('click', () => {
      if (demoBar) demoBar.hidden = true;
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('cm_demo_bar_hidden', '1');
      }
    });

    window.addEventListener('online', () => this.updateOnlineBanner());
    window.addEventListener('offline', () => this.updateOnlineBanner());
    this.updateOnlineBanner();

    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => this.switchLanguage(btn.dataset.lang));
    });

    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => this.toggleTheme());
    document.getElementById('a11y-toggle-btn')?.addEventListener('click', () => {
      Overlays.toggleA11yPanel(document.getElementById('a11y-container'));
    });
    document.getElementById('account-settings-btn')?.addEventListener('click', () => {
      this.openAccountSettingsModal();
    });
    document.getElementById('tour-start-btn')?.addEventListener('click', () => {
      Overlays.startTour(document.getElementById('tour-container'));
    });

    document.querySelectorAll('[data-open-legal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Overlays.openLegalModal(btn.dataset.openLegal, document.getElementById('app-dialog'));
      });
    });

    document.getElementById('reopen-cookies-btn')?.addEventListener('click', () => {
      localStorage.removeItem('cm_cookie_consent');
      Overlays.renderCookieBanner(document.getElementById('cookie-container'), {
        onOpenLegal: (type) => Overlays.openLegalModal(type, document.getElementById('app-dialog'))
      });
    });

    document.getElementById('global-search')?.addEventListener('input', (ev) => {
      IncidentsView.filters.search = ev.target.value;
      if (this.route !== 'incidents' && ev.target.value.trim().length >= 2) {
        this.navigateTo('incidents');
      } else if (this.route === 'incidents') {
        this.renderCurrentRoute();
      }
    });

    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        if (this.mobileDrawerOpen) {
          this.closeMobileDrawer();
        } else if (this.desktopMenuOpen) {
          this.closeDesktopMenu(true);
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth <= 1040 && this.desktopMenuOpen) {
        this.closeDesktopMenu(false);
      } else if (window.innerWidth > 1040 && this.mobileDrawerOpen) {
        this.closeMobileDrawer(false);
      }
    });

    this.setupDesktopHoverMenu();
    this.setupMobileMenuButton();

    const dialog = document.getElementById('app-dialog');
    dialog?.addEventListener('click', (ev) => {
      if (ev.target === dialog) dialog.close();
    });
  }

  renderStaticChrome() {
    document.title = I18n.t('doc_title');
    document.getElementById('demo-bar-pill').textContent = I18n.t('demo_banner_pill');
    document.getElementById('demo-bar-text').textContent = I18n.t('demo_banner_text');
    const demoShort = document.getElementById('demo-bar-text-short');
    if (demoShort) demoShort.textContent = I18n.t('demo_banner_text_short');
    document.getElementById('demo-bar-close')?.setAttribute('aria-label', I18n.t('demo_banner_close'));
    document.getElementById('demo-notice-bar')?.setAttribute('aria-label', I18n.t('demo_banner_pill'));

    const titleEl = document.getElementById('sidebar-brand-title');
    const subEl = document.getElementById('sidebar-brand-sub');
    if (titleEl) titleEl.textContent = I18n.t('brand_title');
    if (subEl) subEl.textContent = I18n.t('brand_sub');
    document.getElementById('sidebar-brand-btn')?.setAttribute('aria-label', `${I18n.t('brand_title')} — ${I18n.t('brand_home_aria')}`);
    document.getElementById('topbar-mobile-brand')?.setAttribute('aria-label', I18n.t('brand_home_aria'));
    document.getElementById('rail-menu-trigger')?.setAttribute('aria-label', I18n.t('menu_open_aria'));
    document.getElementById('mobile-menu-trigger')?.setAttribute('aria-label', I18n.t('menu_open_aria'));
    document.querySelector('.app-sidebar')?.setAttribute('aria-label', I18n.t('portal_aside_aria'));
    document.getElementById('rail-dropdown')?.setAttribute('aria-label', I18n.t('portal_nav_aria'));
    const skipLink = document.getElementById('skip-link');
    if (skipLink) skipLink.textContent = I18n.t('skip_to_content');

    const almanacTitle = document.getElementById('sidebar-almanac-title');
    const almanacBody = document.getElementById('sidebar-almanac-body');
    if (almanacTitle) almanacTitle.textContent = I18n.t('almanac_title');
    if (almanacBody) almanacBody.textContent = I18n.t('almanac_body');

    const lp = document.getElementById('sidebar-legal-privacy');
    const ll = document.getElementById('sidebar-legal-legal');
    const lc = document.getElementById('reopen-cookies-btn');
    if (lp) lp.textContent = I18n.t('footer_privacy');
    if (ll) ll.textContent = I18n.t('footer_legal');
    if (lc) lc.textContent = I18n.t('footer_cookies');

    const crestHtml = html`<img
      src="./img/real/escudo-castillo-entrada.webp"
      alt=""
      width="46"
      height="46"
      class="brand-crest-img"
      decoding="async"
    />`;
    renderHTML(document.getElementById('sidebar-crest'), crestHtml);
    renderHTML(document.getElementById('mobile-crest'), crestHtml);
    renderHTML(document.getElementById('topbar-search-icon'), Icons.svg('search', 16));

    const isDark = document.documentElement.dataset.theme === 'dark';
    const themeBtn = document.getElementById('theme-toggle-btn');
    const a11yBtn = document.getElementById('a11y-toggle-btn');
    const settingsBtn = document.getElementById('account-settings-btn');
    const tourBtn = document.getElementById('tour-start-btn');

    renderHTML(themeBtn, html`${Icons.svg(isDark ? 'sun' : 'moon', 16)}`);
    themeBtn?.setAttribute('aria-label', I18n.t('btn_theme_aria'));

    renderHTML(a11yBtn, html`${Icons.svg('accessibility', 16)}`);
    a11yBtn?.setAttribute('aria-label', I18n.t('btn_a11y_aria'));

    renderHTML(
      settingsBtn,
      html`${Icons.svg('settings', 16)}<span class="topbar-label-desktop">${I18n.t('btn_settings')}</span>`
    );
    settingsBtn?.setAttribute('aria-label', I18n.t('btn_settings_aria'));

    renderHTML(
      tourBtn,
      html`${Icons.svg('compass', 16)}<span class="topbar-label-desktop">${I18n.t('btn_tour')}</span>`
    );
    tourBtn?.setAttribute('aria-label', I18n.t('btn_tour_aria'));

    const searchInput = document.getElementById('global-search');
    if (searchInput) searchInput.placeholder = I18n.t('search_ph');
    const searchLabel = document.getElementById('global-search-label');
    if (searchLabel) searchLabel.textContent = I18n.t('search_label');
    document.getElementById('topbar-lang-group')?.setAttribute('aria-label', I18n.t('lang_group_aria'));

    document.querySelectorAll('[data-lang]').forEach((btn) => {
      const active = btn.dataset.lang === I18n.locale;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  getNavigationItems() {
    return [
      { route: 'home', icon: 'home', label: I18n.t('nav_home') },
      { route: 'report', icon: 'plus', label: I18n.t('nav_report') },
      { route: 'trails', icon: 'hiking', label: I18n.t('nav_trails') },
      { route: 'rentals', icon: 'key', label: I18n.t('nav_rentals') },
      { route: 'map', icon: 'map', label: I18n.t('nav_map') },
      { route: 'incidents', icon: 'list', label: I18n.t('nav_incidents') },
      { route: 'heritage', icon: 'castle', label: I18n.t('nav_heritage') },
      { route: 'culture', icon: 'landmark', label: I18n.t('nav_culture') },
      { route: 'village', icon: 'megaphone', label: I18n.t('nav_village') },
      { route: 'suggestions', icon: 'bulb', label: I18n.t('nav_suggestions') },
      { route: 'clarity', icon: 'chart', label: I18n.t('nav_clarity') },
      ...(AuthService.canChangeStatus() ? [{ route: 'admin', icon: 'shield', label: I18n.t('nav_admin') }] : [])
    ];
  }

  setupDesktopHoverMenu() {
    const anchor = document.getElementById('rail-menu-anchor');
    const trigger = document.getElementById('rail-menu-trigger');
    const dropdown = document.getElementById('rail-dropdown');
    if (!anchor || !trigger || !dropdown) return;

    const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const scheduleClose = () => {
      clearTimeout(this._desktopCloseTimer);
      this._desktopCloseTimer = setTimeout(() => {
        if (!this._pointerOnTrigger && !this._pointerOnDropdown && !this.desktopMenuPinned) {
          this.closeDesktopMenu(false);
        }
      }, 120);
    };

    trigger.addEventListener('pointerenter', () => {
      if (!canHover()) return;
      this._pointerOnTrigger = true;
      clearTimeout(this._desktopCloseTimer);
      this.openDesktopMenu();
    });

    trigger.addEventListener('pointerleave', (ev) => {
      if (!canHover()) return;
      this._pointerOnTrigger = false;
      if (dropdown.contains(ev.relatedTarget)) return;
      scheduleClose();
    });

    dropdown.addEventListener('pointerenter', () => {
      if (!canHover()) return;
      this._pointerOnDropdown = true;
      clearTimeout(this._desktopCloseTimer);
      if (!this.desktopMenuOpen) this.openDesktopMenu();
    });

    dropdown.addEventListener('pointerleave', (ev) => {
      if (!canHover()) return;
      this._pointerOnDropdown = false;
      if (trigger.contains(ev.relatedTarget)) return;
      scheduleClose();
    });

    trigger.addEventListener('click', (ev) => {
      // Keyboard activation (detail === 0) pins open & enters first option
      if (ev.detail === 0) {
        if (this.desktopMenuOpen && this.desktopMenuPinned) {
          this.closeDesktopMenu(true);
        } else {
          this.desktopMenuPinned = true;
          this.openDesktopMenu();
          dropdown.querySelector('[data-route]')?.focus({ preventScroll: true });
        }
        return;
      }
      // Pointer click toggles menu when touch/non-hover or re-clicked
      if (!canHover()) {
        if (this.desktopMenuOpen) this.closeDesktopMenu(false);
        else this.openDesktopMenu();
      } else if (!this.desktopMenuOpen) {
        this.openDesktopMenu();
      }
    });

    trigger.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        this.desktopMenuPinned = true;
        this.openDesktopMenu();
        dropdown.querySelector('[data-route]')?.focus({ preventScroll: true });
      }
    });

    dropdown.addEventListener('keydown', (ev) => {
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(ev.key)) return;
      const items = [...dropdown.querySelectorAll('button:not([disabled])')];
      const idx = items.indexOf(document.activeElement);
      if (idx < 0 || !items.length) return;
      ev.preventDefault();
      let nextIdx = idx;
      if (ev.key === 'ArrowDown') nextIdx = (idx + 1) % items.length;
      else if (ev.key === 'ArrowUp') nextIdx = (idx - 1 + items.length) % items.length;
      else if (ev.key === 'Home') nextIdx = 0;
      else if (ev.key === 'End') nextIdx = items.length - 1;
      items[nextIdx]?.focus({ preventScroll: true });
    });

    anchor.addEventListener('focusout', (ev) => {
      if (ev.relatedTarget && anchor.contains(ev.relatedTarget)) return;
      if (!this._pointerOnTrigger && !this._pointerOnDropdown) {
        this.closeDesktopMenu(false);
      }
    });
  }

  openDesktopMenu() {
    const trigger = document.getElementById('rail-menu-trigger');
    const dropdown = document.getElementById('rail-dropdown');
    if (!trigger || !dropdown) return;
    this.desktopMenuOpen = true;
    dropdown.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
  }

  closeDesktopMenu(restoreFocus = false) {
    const trigger = document.getElementById('rail-menu-trigger');
    const dropdown = document.getElementById('rail-dropdown');
    clearTimeout(this._desktopCloseTimer);
    this.desktopMenuOpen = false;
    this.desktopMenuPinned = false;
    if (dropdown) dropdown.hidden = true;
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus({ preventScroll: true });
    }
  }

  setupMobileMenuButton() {
    document.getElementById('mobile-menu-trigger')?.addEventListener('click', () => {
      if (this.mobileDrawerOpen) {
        this.closeMobileDrawer(true);
      } else {
        this.openMobileDrawer();
      }
    });
  }

  renderSidebarMenu() {
    const items = this.getNavigationItems();
    const isStaff = AuthService.canChangeStatus();
    const incomingCount = isStaff
      ? store.getState().incidents.filter((i) => i.status === 'recibida').length
      : 0;
    const railDot = document.getElementById('rail-menu-dot');
    if (railDot) railDot.hidden = incomingCount <= 0;

    const menuEl = document.getElementById('sidebar-menu');
    renderHTML(
      menuEl,
      html`
        ${items.map(
          (it) => html`
            <li>
              <button
                type="button"
                class="sidebar-link ${this.route === it.route ? 'active' : ''}"
                data-route="${it.route}"
                ${this.route === it.route ? 'aria-current="page"' : ''}
              >
                <span class="sidebar-link-icon">${Icons.svg(it.icon, 18)}</span>
                <span style="flex:1;">${it.label}</span>
                ${it.route === 'admin' && incomingCount > 0
                  ? html`<span class="mobile-drawer-badge">${incomingCount}</span>`
                  : ''}
              </button>
            </li>
          `
        )}
      `
    );

    document.querySelectorAll('[data-route]').forEach((btn) => {
      btn.onclick = () => {
        if (this.desktopMenuOpen) this.closeDesktopMenu(false);
        this.navigateTo(btn.dataset.route);
      };
    });
  }

  renderMobileMenuTrigger() {
    const trigger = document.getElementById('mobile-menu-trigger');
    const dot = document.getElementById('mobile-menu-dot');
    if (!trigger) return;
    trigger.setAttribute('aria-expanded', this.mobileDrawerOpen ? 'true' : 'false');
    const isStaff = AuthService.canChangeStatus();
    const incomingCount = isStaff
      ? store.getState().incidents.filter((i) => i.status === 'recibida').length
      : 0;
    if (dot) dot.hidden = incomingCount <= 0;
  }

  openMobileDrawer() {
    this.mobileDrawerOpen = true;
    document.body.classList.add('drawer-open');
    this.renderMobileMenuTrigger();
    this.renderMobileDrawer();
    document.getElementById('mobile-drawer-close')?.focus({ preventScroll: true });
  }

  closeMobileDrawer(restoreFocus = true) {
    if (!this.mobileDrawerOpen) return;
    this.mobileDrawerOpen = false;
    document.body.classList.remove('drawer-open');
    const root = document.getElementById('mobile-drawer-root');
    if (root) renderHTML(root, html``);
    this.renderMobileMenuTrigger();
    if (restoreFocus) {
      document.getElementById('mobile-menu-trigger')?.focus({ preventScroll: true });
    }
  }

  renderMobileDrawer() {
    const root = document.getElementById('mobile-drawer-root');
    if (!root) return;
    if (!this.mobileDrawerOpen) {
      renderHTML(root, html``);
      return;
    }

    const user = AuthService.getCurrentUser();
    const isStaff = AuthService.canChangeStatus();
    const incomingCount = isStaff
      ? store.getState().incidents.filter((i) => i.status === 'recibida').length
      : 0;
    const navItems = this.getNavigationItems().filter((it) => it.route !== 'admin');

    renderHTML(
      root,
      html`
        <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop">
          <div
            class="mobile-drawer-sheet"
            id="mobile-drawer-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-drawer-title"
          >
            <div class="mobile-drawer-header">
              <div style="display:flex; align-items:center; gap:0.65rem;">
                <div class="sidebar-brand-crest topbar-mobile-crest">
                  <img src="./img/real/escudo-castillo-entrada.webp" alt="" width="38" height="38" class="brand-crest-img" decoding="async" />
                </div>
                <div>
                  <h2 id="mobile-drawer-title" style="font-size:1.1rem; line-height:1.15;">${I18n.t('brand_title')}</h2>
                  <p class="form-hint" style="margin-top:0.1rem;">${I18n.t('mob_drawer_sub')}</p>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" id="mobile-drawer-close" aria-label="${I18n.t('mob_drawer_close')}">
                ${Icons.svg('close', 18)}
              </button>
            </div>

            ${isStaff
              ? html`
                  <button
                    type="button"
                    class="mobile-drawer-admin-card ${this.route === 'admin' ? 'active' : ''}"
                    data-drawer-route="admin"
                  >
                    <span class="mobile-drawer-admin-icon">${Icons.svg('shield', 20)}</span>
                    <span style="flex:1; text-align:left;">
                      <strong style="display:block; font-size:0.95rem;">${I18n.t('nav_admin')}</strong>
                      <span style="font-size:0.78rem; opacity:0.88;">
                        ${incomingCount === 1
                          ? I18n.t('mob_drawer_admin_new_one')
                          : incomingCount > 1
                            ? I18n.t('mob_drawer_admin_new_many', { count: incomingCount })
                            : I18n.t('mob_drawer_admin_sub')}
                      </span>
                    </span>
                    ${incomingCount > 0
                      ? html`<span class="mobile-drawer-badge">${incomingCount}</span>`
                      : Icons.svg('chevronRight', 18)}
                  </button>
                `
              : ''}

            <nav class="mobile-drawer-list" aria-label="${I18n.t('mob_drawer_title')}">
              ${navItems.map(
                (it) => html`
                  <button
                    type="button"
                    class="mobile-drawer-item ${this.route === it.route ? 'active' : ''}"
                    data-drawer-route="${it.route}"
                    ${this.route === it.route ? 'aria-current="page"' : ''}
                  >
                    <span class="mobile-drawer-item-icon">${Icons.svg(it.icon, 19)}</span>
                    <span class="mobile-drawer-item-label">${it.label}</span>
                    <span class="mobile-drawer-item-chevron" aria-hidden="true">${Icons.svg('chevronRight', 16)}</span>
                  </button>
                `
              )}
            </nav>

            <div class="mobile-drawer-footer">
              <div class="mobile-drawer-prefs-row">
                <span class="mobile-drawer-prefs-label">${I18n.t('mob_drawer_tools')}</span>
                <div style="display:flex; align-items:center; gap:0.45rem;">
                  <div class="lang-group" role="group" aria-label="${I18n.t('lang_group_aria')}">
                    <button type="button" data-drawer-lang="es" aria-pressed="${I18n.locale === 'es' ? 'true' : 'false'}" class="${I18n.locale === 'es' ? 'active' : ''}">ES</button>
                    <button type="button" data-drawer-lang="en" aria-pressed="${I18n.locale === 'en' ? 'true' : 'false'}" class="${I18n.locale === 'en' ? 'active' : ''}">EN</button>
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm" id="drawer-toggle-theme">
                    ${Icons.svg(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon', 15)}
                    <span>${document.documentElement.dataset.theme === 'dark' ? I18n.t('btn_theme_light') : I18n.t('btn_theme_dark')}</span>
                  </button>
                </div>
              </div>
              <div class="mobile-drawer-quick-actions">
                ${user
                  ? html`
                      <button type="button" class="btn btn-secondary btn-sm" id="drawer-open-settings">
                        ${Icons.svg('settings', 15)}
                        <span>${I18n.t('btn_settings')}</span>
                      </button>
                    `
                  : html`
                      <button type="button" class="btn btn-primary btn-sm" id="drawer-open-login">
                        ${Icons.svg('user', 15)}
                        <span>${I18n.t('btn_login')}</span>
                      </button>
                    `}
                <button type="button" class="btn btn-secondary btn-sm" id="drawer-open-a11y">
                  ${Icons.svg('accessibility', 15)}
                  <span>${I18n.t('btn_a11y')}</span>
                </button>
                <button type="button" class="btn btn-ghost btn-sm" id="drawer-open-tour">
                  ${Icons.svg('compass', 15)}
                  <span>${I18n.t('btn_tour')}</span>
                </button>
              </div>
              <div class="sidebar-legal-links">
                <button type="button" class="sidebar-legal-btn" data-drawer-legal="privacy">${I18n.t('footer_privacy')}</button>
                <button type="button" class="sidebar-legal-btn" data-drawer-legal="legal">${I18n.t('footer_legal')}</button>
                <button type="button" class="sidebar-legal-btn" id="drawer-open-cookies">${I18n.t('footer_cookies')}</button>
              </div>
            </div>
          </div>
        </div>
      `
    );

    root.querySelector('#mobile-drawer-close')?.addEventListener('click', () => this.closeMobileDrawer());
    root.querySelector('#mobile-drawer-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target.id === 'mobile-drawer-backdrop') this.closeMobileDrawer();
    });
    root.querySelectorAll('[data-drawer-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.drawerRoute;
        this.closeMobileDrawer(false);
        this.navigateTo(target);
      });
    });
    root.querySelectorAll('[data-drawer-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.switchLanguage(btn.dataset.drawerLang);
      });
    });
    root.querySelector('#drawer-toggle-theme')?.addEventListener('click', () => {
      this.toggleTheme();
    });
    root.querySelector('#drawer-open-a11y')?.addEventListener('click', () => {
      this.closeMobileDrawer();
      Overlays.toggleA11yPanel(document.getElementById('a11y-container'));
    });
    root.querySelector('#drawer-open-settings')?.addEventListener('click', () => {
      this.closeMobileDrawer(false);
      this.openAccountSettingsModal();
    });
    root.querySelector('#drawer-open-login')?.addEventListener('click', () => {
      this.closeMobileDrawer(false);
      this.openAuthModal();
    });
    root.querySelector('#drawer-open-tour')?.addEventListener('click', () => {
      this.closeMobileDrawer();
      Overlays.startTour(document.getElementById('tour-container'));
    });
    root.querySelectorAll('[data-drawer-legal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.drawerLegal;
        this.closeMobileDrawer();
        Overlays.openLegalModal(type, document.getElementById('app-dialog'));
      });
    });
    root.querySelector('#drawer-open-cookies')?.addEventListener('click', () => {
      this.closeMobileDrawer();
      localStorage.removeItem('cm_cookie_consent');
      Overlays.renderCookieBanner(document.getElementById('cookie-container'), {
        onOpenLegal: (type) => Overlays.openLegalModal(type, document.getElementById('app-dialog'))
      });
    });
  }

  renderTopbarUser() {
    const user = AuthService.getCurrentUser();
    const area = document.getElementById('topbar-user-area');
    if (!area) return;

    if (!user) {
      renderHTML(
        area,
        html`
          <button type="button" class="topbar-control-btn topbar-login-btn" id="open-login-btn">
            ${Icons.svg('user', 15)}
            <span>${I18n.t('btn_login')}</span>
          </button>
        `
      );
      area.querySelector('#open-login-btn')?.addEventListener('click', () => this.openAuthModal());
      return;
    }

    const initials = Helpers.getInitials(user.name);
    const bg = Helpers.getAvatarColor(user.email || user.name);

    renderHTML(
      area,
      html`
        <div style="display:inline-flex; align-items:center; gap:0.45rem;">
          <button
            type="button"
            class="user-pill"
            id="user-pill-settings-btn"
            style="cursor:pointer;"
            title="${I18n.t('btn_settings_title')}"
          >
            <div class="avatar-initials" style="background:${bg};" aria-hidden="true">${initials}</div>
            <div class="topbar-label-desktop" style="text-align:left;">
              <div class="user-pill-name">${user.name}</div>
              <div class="user-pill-role">${AuthService.getRoleLabel(user.role)}</div>
            </div>
          </button>
          <button type="button" class="topbar-control-btn" id="logout-btn" aria-label="${I18n.t('btn_logout')}">
            ${Icons.svg('logout', 15)}
          </button>
        </div>
      `
    );

    area.querySelector('#user-pill-settings-btn')?.addEventListener('click', () => this.openAccountSettingsModal());
    area.querySelector('#logout-btn')?.addEventListener('click', async () => {
      await AuthService.logout();
      if (this.route === 'admin') this.route = 'home';
      this.renderTopbarUser();
      this.renderSidebarMenu();
      this.renderCurrentRoute();
    });
  }

  navigateTo(route) {
    if (this.route === route) return;
    if (route === 'admin') {
      AdminDashboard.notifyPanelEntered();
    }
    const applyRoute = () => {
      this.route = route;
      this.renderSidebarMenu();
      this.renderMobileMenuTrigger();
      this.renderCurrentRoute();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Skip view transition for 'map' so Leaflet measures stable layout dimensions immediately
    if (route !== 'map' && document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(applyRoute);
    } else {
      applyRoute();
    }
  }

  openIncidentDetail(incidentId) {
    IncidentsView.openDetailModal(incidentId, document.getElementById('app-dialog'), {
      onRefresh: () => this.renderCurrentRoute(),
      onRequireAuth: () => this.openAuthModal()
    });
  }

  renderCurrentRoute() {
    const container = document.getElementById('workspace-content');
    if (!container) return;
    MapComponent.destroyAll();

    switch (this.route) {
      case 'home':
        HomeView.render(container, {
          onNavigate: (r) => this.navigateTo(r),
          onOpenIncident: (id) => this.openIncidentDetail(id),
          onRequireAuth: () => this.openAuthModal()
        });
        break;
      case 'report':
        ReportWizard.render(container, {
          onDone: (next) => this.navigateTo(next || 'incidents'),
          onOpenIncident: (id) => this.openIncidentDetail(id),
          onRequireAuth: () => this.openAuthModal()
        });
        break;
      case 'map':
        MapView.render(container, {
          onOpenIncident: (id) => this.openIncidentDetail(id),
          onNavigate: (r) => this.navigateTo(r)
        });
        break;
      case 'incidents':
        IncidentsView.render(container, {
          onOpenIncident: (id) => this.openIncidentDetail(id),
          onRequireAuth: () => this.openAuthModal(),
          onAddCustomIncident: (newCat) => {
            ReportWizard.reset({ category: newCat.id });
            this.navigateTo('report');
          }
        });
        break;
      case 'heritage':
        HeritageView.render(container, {
          onReportHeritage: (site) => {
            ReportWizard.reset({
              title: `Incidencia en ${site.name}`,
              category: 'patrimonio',
              street: site.street,
              lat: site.lat,
              lng: site.lng
            });
            this.navigateTo('report');
          }
        });
        break;
      case 'trails':
        TrailsView.render(container, {
          onNavigate: (r) => this.navigateTo(r),
          onReportTrail: (trail) => {
            ReportWizard.reset({
              title: `Incidencia en ${trail.code} (${trail.name})`,
              category: 'caminos',
              street: trail.startPoint,
              lat: trail.lat,
              lng: trail.lng
            });
            this.navigateTo('report');
          }
        });
        break;
      case 'rentals':
        RentalsView.render(container, {
          onRequireAuth: () => this.openAuthModal()
        });
        break;
      case 'culture':
        CultureView.render(container, {
          onNavigate: (r) => this.navigateTo(r)
        });
        break;
      case 'village':
        VillageView.render(container, {
          onNavigate: (r) => this.navigateTo(r)
        });
        break;
      case 'suggestions':
        SuggestionBoard.render(container, {
          onRefresh: () => this.renderCurrentRoute(),
          onRequireAuth: () => this.openAuthModal()
        });
        break;
      case 'clarity':
        ClarityView.render(container);
        break;
      case 'admin':
        AdminDashboard.render(container, {
          onOpenIncident: (id) => this.openIncidentDetail(id),
          onRefresh: () => this.renderCurrentRoute()
        });
        break;
      default:
        this.navigateTo('home');
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new CitizenPortalApp();
  app.init();
});
