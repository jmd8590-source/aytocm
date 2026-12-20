/**
 * Real Server-Verified Authentication & 2-Role RBAC Service
 * Roles:
 *   - 'citizen': Ciudadano/a (informarse, ver, apoyar y añadir incidencias/propuestas/alquileres)
 *   - 'admin': Personal de Ayuntamiento (gestión integral, cambio de estados, respuestas oficiales, verificación y roles)
 */

import { ApiClient } from './apiClient.js';
import { store } from '../state/store.js';

const ROLE_LABELS = {
  citizen: 'Ciudadano/a',
  admin: 'Personal de Ayuntamiento'
};

export const AuthService = {
  async init(onSessionChange) {
    try {
      const { user } = await ApiClient.request('/api/auth/me');
      if (!user) {
        ApiClient.setToken('');
      }
      store.setState({ currentUser: user || null, authReady: true, dbConnected: true });
      if (onSessionChange) onSessionChange(user || null);
    } catch (err) {
      console.warn('Auth session check offline fallback:', err.message);
      store.setState({ currentUser: null, authReady: true, dbConnected: false });
      if (onSessionChange) onSessionChange(null);
    }
  },

  async login(email, password) {
    const { user, token } = await ApiClient.request('/api/auth/login', {
      method: 'POST',
      body: { email: email.trim(), password }
    });
    ApiClient.setToken(token);
    store.setState({ currentUser: user, dbConnected: true });
    return user;
  },

  async register({ name, email, password, phone = '', role = 'citizen', consentAccepted = false }) {
    if (!consentAccepted) {
      throw new Error('Debes aceptar la Política de Privacidad para crear tu cuenta.');
    }
    const normalizedRole = role === 'admin' ? 'admin' : 'citizen';
    const { user, token } = await ApiClient.request('/api/auth/register', {
      method: 'POST',
      body: {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        role: normalizedRole,
        consentAccepted: true
      }
    });
    ApiClient.setToken(token);
    store.setState({ currentUser: user, dbConnected: true });
    return user;
  },

  async logout() {
    try {
      await ApiClient.request('/api/auth/logout', { method: 'POST' });
    } catch {
      // Ignore network errors on logout
    }
    ApiClient.setToken('');
    store.setState({ currentUser: null, usersDirectory: [] });
  },

  async updateProfile({ name, email, phone = '' }) {
    const { user } = await ApiClient.request('/api/auth/profile', {
      method: 'PATCH',
      body: {
        name: String(name || '').trim(),
        email: String(email || '').trim(),
        phone: String(phone || '').trim()
      }
    });
    store.setState({ currentUser: user });
    return user;
  },

  async changePassword({ currentPassword, newPassword }) {
    return ApiClient.request('/api/auth/password', {
      method: 'POST',
      body: { currentPassword, newPassword }
    });
  },

  getCurrentUser() {
    return store.getState().currentUser;
  },

  /**
   * Any authenticated user (citizen or admin) can add an incident
   */
  canCreateIncident() {
    return Boolean(this.getCurrentUser());
  },

  /**
   * Personal de Ayuntamiento ('admin') can change incident statuses and manage the portal
   */
  canChangeStatus() {
    const user = this.getCurrentUser();
    return Boolean(user && user.role === 'admin');
  },

  /**
   * Alias for staff access to the municipal management panel
   */
  isStaff() {
    return this.canChangeStatus();
  },

  /**
   * Personal de Ayuntamiento ('admin') has full municipal privileges
   */
  isAdmin() {
    const user = this.getCurrentUser();
    return Boolean(user && user.role === 'admin');
  },

  getRoleLabel(role) {
    return ROLE_LABELS[role] || 'Ciudadano/a';
  },

  async loadUsersDirectory() {
    if (!this.isAdmin()) return [];
    const { users } = await ApiClient.request('/api/admin/users');
    store.setState({ usersDirectory: users || [] });
    return users || [];
  },

  async updateUserRole(targetUid, newRole) {
    if (!this.isAdmin()) {
      throw new Error('Solo el Personal de Ayuntamiento puede cambiar roles.');
    }
    await ApiClient.request(`/api/admin/users/${encodeURIComponent(targetUid)}/role`, {
      method: 'PATCH',
      body: { role: newRole }
    });
    await this.loadUsersDirectory();
  }
};
