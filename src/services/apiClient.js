/**
 * Live Cloud API Client — Connects directly to our dedicated Cloudflare Worker + D1 SQL Database
 * Zero dependencies on external projects.
 */

const LIVE_API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://aytocm-api.jmd8590.workers.dev';
const TOKEN_KEY = 'cm_auth_token';

export const ApiClient = {
  getToken() {
    return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY) || '';
  },

  setToken(token) {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
    }
  },

  async request(path, { method = 'GET', body = null } = {}) {
    const headers = { Accept: 'application/json' };
    const token = this.getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    if (body !== null) {
      headers['Content-Type'] = 'application/json';
    }

    const res = await fetch(`${LIVE_API_BASE}${path}`, {
      method,
      headers,
      credentials: 'include',
      ...(body !== null ? { body: JSON.stringify(body) } : {})
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Error ${res.status}`);
    }
    return data;
  }
};
