/**
 * Accessible Toast Notifications (Zero emojis, strictly textContent — Zero XSS)
 */

import { Icons } from '../utils/icons.js';

export const NotificationService = {
  showToast(title, message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');

    const iconName = type === 'success' ? 'check' : type === 'error' || type === 'warning' ? 'alert' : 'bulb';
    const iconWrap = document.createElement('span');
    iconWrap.style.marginTop = '2px';
    iconWrap.innerHTML = Icons.svg(iconName, 18).value;

    const textWrap = document.createElement('div');
    textWrap.style.flex = '1';

    const titleEl = document.createElement('div');
    titleEl.style.fontWeight = '600';
    titleEl.textContent = title;

    const msgEl = document.createElement('div');
    msgEl.style.color = 'var(--text-secondary)';
    msgEl.style.fontSize = '0.8rem';
    msgEl.textContent = message;

    textWrap.append(titleEl, msgEl);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-ghost btn-sm';
    closeBtn.setAttribute('aria-label', 'Cerrar notificación');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => toast.remove());

    toast.append(iconWrap, textWrap, closeBtn);
    container.appendChild(toast);

    setTimeout(() => {
      if (toast.isConnected) toast.remove();
    }, 4500);
  }
};
