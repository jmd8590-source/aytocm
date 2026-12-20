/**
 * Live Cloud Database Audit Log Service
 */

import { ApiClient } from './apiClient.js';
import { store } from '../state/store.js';

export const AuditService = {
  async loadRemote() {
    try {
      const { logs } = await ApiClient.request('/api/audit');
      if (Array.isArray(logs)) {
        store.setState({ auditLogs: logs });
      }
    } catch {
      // Optional non-blocking fetch
    }
  },

  subscribeRealtime() {
    this.loadRemote();
  }
};
