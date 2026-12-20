/**
 * Live Cloud Database Suggestions / Citizen Proposals Service
 */

import { ApiClient } from './apiClient.js';
import { store } from '../state/store.js';
import { NotificationService } from './notificationService.js';
import { AuditService } from './auditService.js';

let lastSuggestionsSignature = '';

export const SuggestionService = {
  async loadRemote() {
    try {
      const { suggestions } = await ApiClient.request('/api/suggestions');
      if (Array.isArray(suggestions) && suggestions.length > 0) {
        const nextSignature = JSON.stringify(suggestions);
        if (nextSignature !== lastSuggestionsSignature) {
          lastSuggestionsSignature = nextSignature;
          store.setState({ suggestions });
        }
      }
    } catch (err) {
      console.warn('Using cached local suggestions:', err.message);
    }
  },

  subscribeRealtime() {
    this.loadRemote();
  },

  async createSuggestion({ title, description, budgetEstimate = 'En valoración' }) {
    const { suggestion } = await ApiClient.request('/api/suggestions', {
      method: 'POST',
      body: { title: title.trim(), description: description.trim(), budgetEstimate: budgetEstimate.trim() }
    });
    store.setState((prev) => ({ ...prev, suggestions: [suggestion, ...prev.suggestions] }));
    NotificationService.showToast('Propuesta publicada', 'Ya está visible para todos los vecinos.', 'success');
    return suggestion;
  },

  async toggleVote(suggestionId, onRequireAuth = null) {
    const user = store.getState().currentUser;
    if (!user) {
      if (onRequireAuth) onRequireAuth();
      else NotificationService.showToast('Inicia sesión', 'Entra con tu cuenta para apoyar propuestas.', 'info');
      return null;
    }
    const { suggestion, voted } = await ApiClient.request(`/api/suggestions/${encodeURIComponent(suggestionId)}/vote`, {
      method: 'POST'
    });
    store.setState((prev) => ({
      ...prev,
      suggestions: prev.suggestions.map((s) => (s.id === suggestionId ? suggestion : s))
    }));
    return voted;
  },

  async respond(suggestionId, officialResponse, status) {
    const { suggestion } = await ApiClient.request(`/api/suggestions/${encodeURIComponent(suggestionId)}/respond`, {
      method: 'PATCH',
      body: { officialResponse, status }
    });
    store.setState((prev) => ({
      ...prev,
      suggestions: prev.suggestions.map((s) => (s.id === suggestionId ? suggestion : s))
    }));
    await AuditService.loadRemote();
    NotificationService.showToast('Respuesta oficial guardada', 'Visible en el tablón de propuestas.', 'success');
  }
};
