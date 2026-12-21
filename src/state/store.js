/**
 * Reactive In-Memory Store — Portal del Ciudadano de Cumbres Mayores
 */

import {
  MUNICIPALITY,
  DEPARTMENTS,
  CATEGORIES,
  VILLAGE_NOTICES,
  LOCAL_SERVICES_GUIDE,
  HERITAGE_SITES,
  TRAILS_CATALOG,
  CARAVAN_AREA_INFO,
  SEED_RENTALS,
  SEED_INCIDENTS,
  SEED_SUGGESTIONS
} from './seedData.js';
import { I18nContent } from '../utils/i18nContent.js';

const CUSTOM_CATS_KEY = 'cm_custom_categories';

function loadSavedCustomCategories() {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOM_CATS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

class Store {
  constructor() {
    this.subscribers = new Set();
    const savedCustom = loadSavedCustomCategories();
    this.state = {
      municipality: MUNICIPALITY,
      departments: DEPARTMENTS,
      categories: [...CATEGORIES, ...savedCustom],
      notices: VILLAGE_NOTICES,
      localServices: LOCAL_SERVICES_GUIDE,
      heritage: HERITAGE_SITES,
      trails: TRAILS_CATALOG,
      caravanArea: CARAVAN_AREA_INFO,
      currentUser: null,
      authReady: false,
      dbConnected: false,
      incidents: [...SEED_INCIDENTS],
      suggestions: [...SEED_SUGGESTIONS],
      rentals: [...SEED_RENTALS],
      auditLogs: [],
      usersDirectory: [],
      pendingOfflineCount: 0,
      theme: (typeof localStorage !== 'undefined' && localStorage.getItem('cm_theme')) || 'light'
    };
  }

  getState() {
    return this.state;
  }

  setState(updater) {
    this.state = typeof updater === 'function' ? updater(this.state) : { ...this.state, ...updater };
    for (const listener of this.subscribers) {
      listener(this.state);
    }
  }

  subscribe(listener) {
    this.subscribers.add(listener);
    return () => this.subscribers.delete(listener);
  }

  addCustomCategory(rawLabel) {
    const clean = String(rawLabel || '').trim().slice(0, 55);
    if (clean.length < 2) {
      throw new Error('Escribe un nombre válido para el nuevo tipo de aviso.');
    }
    const existing = this.state.categories.find(
      (c) => c.name.toLowerCase() === clean.toLowerCase() || c.id.toLowerCase() === clean.toLowerCase()
    );
    if (existing) return existing;

    const newCat = {
      id: clean,
      name: clean,
      icon: 'plus',
      departmentId: 'dep-vias',
      riskFactor: 3,
      isCustom: true
    };

    const nextCategories = [...this.state.categories, newCat];
    if (typeof localStorage !== 'undefined') {
      const customOnly = nextCategories.filter((c) => c.isCustom);
      localStorage.setItem(CUSTOM_CATS_KEY, JSON.stringify(customOnly));
    }
    this.setState({ categories: nextCategories });
    return newCat;
  }

  getCategoryName(catId) {
    if (!catId) return 'General';
    const found = this.state.categories.find((c) => c.id === catId);
    const base = found ? found.name : String(catId);
    return found?.isCustom ? base : I18nContent.categoryName(catId, base);
  }
}

export const store = new Store();
