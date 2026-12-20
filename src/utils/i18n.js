/**
 * Bilingual Dictionary ES / EN — Portal del Ciudadano de Cumbres Mayores
 * Uses exact requested phrasing: "Avisar de incidencia"
 */

const TRANSLATIONS = {
  es: {
    demo_banner_pill: 'PROPUESTA DEMO',
    demo_banner_text: 'Portal del Ciudadano en demostración — No es la sede electrónica oficial del Ayuntamiento de Cumbres Mayores.',
    brand_title: 'Cumbres Mayores',
    brand_sub: 'Portal del Ciudadano',
    nav_home: 'Portada',
    nav_report: 'Avisar de incidencia',
    nav_map: 'Mapa en vivo',
    nav_incidents: 'Incidencias del pueblo',
    nav_village: 'Bandos y Pueblo',
    nav_heritage: 'Paseo Patrimonial',
    nav_trails: 'Senderos y caminos',
    nav_rentals: 'Alquila en Cumbres',
    nav_culture: 'Cultura y Gastronomía',
    nav_suggestions: 'Propuestas',
    nav_clarity: 'Cuentas claras',
    nav_admin: 'Personal de Ayuntamiento',
    mob_home: 'Inicio',
    mob_report: 'Incidencia',
    mob_trails: 'Senderos',
    mob_rentals: 'Alquila',
    mob_map: 'Mapa',
    mob_heritage: 'Patrimonio',
    mob_culture: 'Cultura',
    mob_menu: 'Menú',
    mob_drawer_title: 'Todas las secciones',
    mob_drawer_sub: 'Navegación completa del Portal de Cumbres Mayores',
    search_ph: 'Buscar rincón o código (CM-2026-...)...',
    btn_tour: 'Guía',
    btn_a11y: 'Lectura',
    btn_settings: 'Ajustes',
    btn_logout: 'Salir',
    btn_login: 'Entrar',
    greeting_morning: 'Buenos días, Cumbres Mayores',
    greeting_afternoon: 'Buenas tardes, Cumbres Mayores',
    greeting_evening: 'Buenas noches, Cumbres Mayores',
    hero_kicker: 'PORTAL DEL CIUDADANO · SIERRA DE ARACENA',
    hero_sub: 'Infórmate al día de tu pueblo, descubre su patrimonio milenario, su gastronomía ibérica y sus tradiciones, o comunica cualquier incidencia en cualquier punto del municipio.',
    hero_cta_primary: 'Avisar de incidencia',
    hero_track_ph: 'Seguir código de incidencia (ej. CM-2026-00481)',
    footer_privacy: 'Privacidad',
    footer_legal: 'Aviso legal',
    footer_cookies: 'Cookies'
  },
  en: {
    demo_banner_pill: 'DEMO PROPOSAL',
    demo_banner_text: 'Citizen Portal demonstration — Not the official website of Cumbres Mayores Town Council.',
    brand_title: 'Cumbres Mayores',
    brand_sub: 'Citizen Portal',
    nav_home: 'Home',
    nav_report: 'Report an incident',
    nav_map: 'Live village map',
    nav_incidents: 'Village incidents',
    nav_village: 'Village notices',
    nav_heritage: 'Heritage walk',
    nav_trails: 'Trails & paths',
    nav_rentals: 'Rent in Cumbres',
    nav_culture: 'Culture & Gastronomy',
    nav_suggestions: 'Proposals',
    nav_clarity: 'Open metrics',
    nav_admin: 'Town Council Staff',
    mob_home: 'Home',
    mob_report: 'Report',
    mob_trails: 'Trails',
    mob_rentals: 'Rentals',
    mob_map: 'Map',
    mob_heritage: 'Heritage',
    mob_culture: 'Culture',
    mob_menu: 'Menu',
    mob_drawer_title: 'All sections',
    mob_drawer_sub: 'Full navigation for the Cumbres Mayores Portal',
    search_ph: 'Search place or code (CM-2026-...)...',
    btn_tour: 'Guide',
    btn_a11y: 'Reading',
    btn_settings: 'Settings',
    btn_logout: 'Sign out',
    btn_login: 'Sign in',
    greeting_morning: 'Good morning, Cumbres Mayores',
    greeting_afternoon: 'Good afternoon, Cumbres Mayores',
    greeting_evening: 'Good evening, Cumbres Mayores',
    hero_kicker: 'CITIZEN PORTAL · SIERRA DE ARACENA',
    hero_sub: 'Stay informed about your village, explore its medieval castle, Iberian ham gastronomy, and centuries-old traditions, or report an incident anywhere in the municipality.',
    hero_cta_primary: 'Report an incident',
    hero_track_ph: 'Track incident code (e.g. CM-2026-00481)',
    footer_privacy: 'Privacy',
    footer_legal: 'Legal notice',
    footer_cookies: 'Cookies'
  }
};

export const I18n = {
  locale: 'es',

  init() {
    const saved = localStorage.getItem('cm_locale');
    if (saved && TRANSLATIONS[saved]) {
      this.locale = saved;
    }
    document.documentElement.lang = this.locale;
  },

  setLocale(lang) {
    if (!TRANSLATIONS[lang]) return;
    this.locale = lang;
    localStorage.setItem('cm_locale', lang);
    document.documentElement.lang = lang;
  },

  t(key) {
    return TRANSLATIONS[this.locale]?.[key] || TRANSLATIONS.es[key] || key;
  },

  getDynamicGreeting() {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 13) return this.t('greeting_morning');
    if (hour >= 13 && hour < 20) return this.t('greeting_afternoon');
    return this.t('greeting_evening');
  }
};
