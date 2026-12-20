/**
 * Real Server-Verified Authentication & 3-Role RBAC Service
 * Roles:
 *   - 'citizen': Ciudadano (solo informarse, ver, apoyar y agregar incidencias/propuestas)
 *   - 'maintenance': Personal de mantenimiento (puede cambiar el estado de las incidencias)
 *   - 'admin': Administrador — Corporación del Ayuntamiento (gestión total, respuestas oficiales y roles)
 */

import { ApiClient } from './apiClient.js';
import { store } from '../state/store.js';

const ROLE_LABELS = {
  citizen: 'Ciudadano/a',
  maintenance: 'Personal de mantenimiento',
  admin: 'Corporación del Ayuntamiento (Admin)'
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

  async register({ name, email, password, phone = '', consentAccepted = false }) {
    if (!consentAccepted) {
      throw new Error('Debes aceptar la Política de Privacidad para crear tu cuenta de ciudadano.');
    }
    const { user, token } = await ApiClient.request('/api/auth/register', {
      method: 'POST',
      body: {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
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
   * Any authenticated user (citizen, maintenance, admin) can add an incident
   */
  canCreateIncident() {
    return Boolean(this.getCurrentUser());
  },

  /**
   * Personal de mantenimiento OR Corporación Municipal (Admin) can change incident statuses
   */
  canChangeStatus() {
    const user = this.getCurrentUser();
    return Boolean(user && ['maintenance', 'admin'].includes(user.role));
  },

  /**
   * Alias for staff access to the operational incident management view
   */
  isStaff() {
    return this.canChangeStatus();
  },

  /**
   * ONLY Corporación del Ayuntamiento ('admin') has full administrator privileges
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
      throw new Error('Solo el personal de la Corporación del Ayuntamiento puede cambiar roles.');
    }
    await ApiClient.request(`/api/admin/users/${encodeURIComponent(targetUid)}/role`, {
      method: 'PATCH',
      body: { role: newRole }
    });
    await this.loadUsersDirectory();
  }
};
