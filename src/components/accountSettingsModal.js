/**
 * Modal de Ajustes de Cuenta (Menú Superior)
 * Permite al usuario cambiar su nombre, correo, teléfono / información personal y su contraseña en la base de datos real.
 */

import { html, renderHTML } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { Helpers } from '../utils/helpers.js';
import { AuthService } from '../services/authService.js';
import { NotificationService } from '../services/notificationService.js';

export const AccountSettingsModal = {
  open(dialogEl, { onUpdated, onRequireLogin, onToggleTheme }) {
    if (!dialogEl) return;
    const user = AuthService.getCurrentUser();

    if (!user) {
      renderHTML(
        dialogEl,
        html`
          <div class="dialog-inner">
            <div class="dialog-header">
              <div>
                <p class="kicker">PREFERENCIAS Y CUENTA PERSONAL</p>
                <h2 style="font-size:1.28rem; margin-top:0.15rem;">Ajustes</h2>
              </div>
              <button type="button" class="topbar-control-btn" id="close-settings-dlg" aria-label="Cerrar ajustes">
                ${Icons.svg('close', 16)}
              </button>
            </div>

            <div class="dialog-body" style="display:flex; flex-direction:column; gap:1.15rem;">
              <div class="card" style="background:var(--bg-surface-subtle); padding:1.25rem;">
                <div style="display:flex; align-items:flex-start; gap:0.85rem;">
                  <div class="caravan-icon-badge" style="width:42px; height:42px;" aria-hidden="true">
                    ${Icons.svg('user', 20)}
                  </div>
                  <div>
                    <h3 style="font-size:1.08rem; margin-bottom:0.3rem;">Gestiona tu nombre, contraseña y datos personales</h3>
                    <p style="font-size:0.88rem; margin-bottom:0.9rem;">
                      Inicia sesión con tu cuenta (o regístrate como ciudadano) para modificar tu nombre completo, teléfono de contacto, correo electrónico o cambiar tu contraseña cuando quieras.
                    </p>
                    <button type="button" class="btn btn-primary btn-sm" id="settings-go-login-btn">
                      ${Icons.svg('user', 15)}
                      <span>Iniciar sesión o crear cuenta</span>
                    </button>
                  </div>
                </div>
              </div>

              <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; padding:0.9rem 1.05rem; border:1px solid var(--border-hairline); border-radius:14px;">
                <div>
                  <div style="font-weight:600; font-size:0.9rem;">Apariencia visual del portal</div>
                  <div class="form-hint">Alternar entre modo claro serrano y modo oscuro</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" id="settings-toggle-theme-btn">
                  Cambiar tema
                </button>
              </div>
            </div>
          </div>
        `
      );

      dialogEl.querySelector('#close-settings-dlg')?.addEventListener('click', () => dialogEl.close());
      dialogEl.querySelector('#settings-go-login-btn')?.addEventListener('click', () => {
        dialogEl.close();
        if (onRequireLogin) onRequireLogin();
      });
      dialogEl.querySelector('#settings-toggle-theme-btn')?.addEventListener('click', () => {
        if (onToggleTheme) onToggleTheme();
      });

      if (!dialogEl.open) dialogEl.showModal();
      return;
    }

    const initials = Helpers.getInitials(user.name);
    const avatarBg = Helpers.getAvatarColor(user.email || user.name);

    renderHTML(
      dialogEl,
      html`
        <div class="dialog-inner">
          <div class="dialog-header">
            <div>
              <p class="kicker">MI CUENTA · PORTAL DE CUMBRES MAYORES</p>
              <h2 style="font-size:1.28rem; margin-top:0.15rem;">Ajustes de cuenta e información personal</h2>
            </div>
            <button type="button" class="topbar-control-btn" id="close-settings-dlg" aria-label="Cerrar ajustes">
              ${Icons.svg('close', 16)}
            </button>
          </div>

          <div class="dialog-body" style="display:flex; flex-direction:column; gap:1.35rem;">
            <!-- Cabecera resumen del usuario -->
            <div style="display:flex; align-items:center; gap:0.9rem; padding:0.95rem 1.1rem; border-radius:16px; background:var(--bg-surface-subtle); border:1px solid var(--border-hairline);">
              <div
                class="avatar-initials"
                style="background:${avatarBg}; width:44px; height:44px; font-size:0.95rem;"
                aria-hidden="true"
              >
                ${initials}
              </div>
              <div>
                <div style="font-weight:700; font-size:1rem; color:var(--text-primary);">${user.name}</div>
                <div style="font-size:0.8rem; color:var(--text-muted);">
                  ${user.email} · <strong>${AuthService.getRoleLabel(user.role)}</strong>
                </div>
              </div>
            </div>

            <!-- 1. Formulario de Información Personal -->
            <form id="settings-profile-form" style="padding-bottom:1.25rem; border-bottom:1px solid var(--border-hairline);">
              <p class="kicker" style="margin-bottom:0.65rem;">1. INFORMACIÓN PERSONAL</p>

              <div class="form-group">
                <label class="form-label" for="acc-name">Nombre y apellidos *</label>
                <input
                  id="acc-name"
                  name="name"
                  type="text"
                  class="form-control"
                  required
                  minlength="2"
                  maxlength="120"
                  value="${user.name || ''}"
                />
              </div>

              <div class="editorial-grid-2">
                <div class="form-group">
                  <label class="form-label" for="acc-email">Correo electrónico *</label>
                  <input
                    id="acc-email"
                    name="email"
                    type="email"
                    class="form-control"
                    required
                    maxlength="160"
                    value="${user.email || ''}"
                  />
                </div>

                <div class="form-group">
                  <label class="form-label" for="acc-phone">Teléfono / WhatsApp</label>
                  <input
                    id="acc-phone"
                    name="phone"
                    type="tel"
                    class="form-control"
                    maxlength="35"
                    value="${user.phone || ''}"
                    placeholder="Ej. 654 321 987"
                  />
                </div>
              </div>

              <div style="display:flex; justify-content:flex-end;">
                <button type="submit" class="btn btn-primary btn-sm" id="save-profile-btn">
                  ${Icons.svg('check', 15)}
                  <span>Guardar información personal</span>
                </button>
              </div>
            </form>

            <!-- 2. Formulario de Cambio de Contraseña -->
            <form id="settings-password-form">
              <p class="kicker" style="margin-bottom:0.65rem;">2. CAMBIAR CONTRASEÑA</p>

              <div class="form-group">
                <label class="form-label" for="acc-curr-pwd">Contraseña actual *</label>
                <input
                  id="acc-curr-pwd"
                  name="currentPassword"
                  type="password"
                  class="form-control"
                  required
                  autocomplete="current-password"
                  placeholder="Escribe tu contraseña actual"
                />
              </div>

              <div class="editorial-grid-2">
                <div class="form-group">
                  <label class="form-label" for="acc-new-pwd">Nueva contraseña (mín. 6 caracteres) *</label>
                  <input
                    id="acc-new-pwd"
                    name="newPassword"
                    type="password"
                    class="form-control"
                    required
                    minlength="6"
                    autocomplete="new-password"
                    placeholder="Nueva contraseña"
                  />
                </div>

                <div class="form-group">
                  <label class="form-label" for="acc-conf-pwd">Confirmar nueva contraseña *</label>
                  <input
                    id="acc-conf-pwd"
                    name="confirmPassword"
                    type="password"
                    class="form-control"
                    required
                    minlength="6"
                    autocomplete="new-password"
                    placeholder="Repite la nueva contraseña"
                  />
                </div>
              </div>

              <div style="display:flex; justify-content:flex-end;">
                <button type="submit" class="btn btn-accent btn-sm" id="save-password-btn">
                  ${Icons.svg('shield', 15)}
                  <span>Actualizar contraseña</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      `
    );

    dialogEl.querySelector('#close-settings-dlg')?.addEventListener('click', () => dialogEl.close());

    dialogEl.querySelector('#settings-profile-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const form = ev.currentTarget;
      const btn = dialogEl.querySelector('#save-profile-btn');
      const name = form.elements.name?.value.trim() || '';
      const email = form.elements.email?.value.trim() || '';
      const phone = form.elements.phone?.value.trim() || '';

      if (name.length < 2) {
        NotificationService.showToast('Nombre demasiado corto', 'Introduce tu nombre o alias completo.', 'warning');
        return;
      }

      try {
        if (btn) btn.disabled = true;
        await AuthService.updateProfile({ name, email, phone });
        NotificationService.showToast('Datos actualizados', 'Tu información personal se ha guardado en tu cuenta.', 'success');
        if (onUpdated) onUpdated();
        this.open(dialogEl, { onUpdated, onRequireLogin, onToggleTheme });
      } catch (err) {
        NotificationService.showToast('No se pudo actualizar', err.message, 'error');
        if (btn) btn.disabled = false;
      }
    });

    dialogEl.querySelector('#settings-password-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const form = ev.currentTarget;
      const btn = dialogEl.querySelector('#save-password-btn');
      const currentPassword = form.elements.currentPassword?.value || '';
      const newPassword = form.elements.newPassword?.value || '';
      const confirmPassword = form.elements.confirmPassword?.value || '';

      if (newPassword.length < 6) {
        NotificationService.showToast('Contraseña corta', 'La nueva contraseña debe tener al menos 6 caracteres.', 'warning');
        return;
      }
      if (newPassword !== confirmPassword) {
        NotificationService.showToast('No coinciden', 'La nueva contraseña y su confirmación deben ser iguales.', 'warning');
        return;
      }

      try {
        if (btn) btn.disabled = true;
        await AuthService.changePassword({ currentPassword, newPassword });
        form.reset();
        NotificationService.showToast('Contraseña actualizada', 'Tu nueva contraseña ya está activa.', 'success');
      } catch (err) {
        NotificationService.showToast('Error al cambiar contraseña', err.message, 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    });

    if (!dialogEl.open) dialogEl.showModal();
  }
};
