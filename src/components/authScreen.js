/**
 * Citizen & Municipal Account Modal (<dialog>)
 * Connected directly to the live Cloudflare D1 database with server-side PBKDF2 auth.
 */

import { html, renderHTML, Security } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { I18n } from '../utils/i18n.js';
import { AuthService } from '../services/authService.js';
import { NotificationService } from '../services/notificationService.js';

export const AuthScreen = {
  mode: 'login', // 'login' | 'register'

  openModal(dialogEl, { onSuccess, onOpenLegal } = {}) {
    if (!dialogEl) return;

    renderHTML(
      dialogEl,
      html`
        <div class="dialog-inner">
          <div class="dialog-header">
            <div style="display:flex; align-items:center; gap:0.65rem;">
              <div class="sidebar-brand-crest" style="width:40px; height:40px; border-radius:11px;">
                <img src="./img/real/escudo-castillo-entrada.webp" alt="" width="40" height="40" class="brand-crest-img" decoding="async" />
              </div>
              <div>
                <h2 style="font-size:1.18rem;">${I18n.t('auth_title')}</h2>
                <p class="form-hint">${I18n.t('auth_sub')}</p>
              </div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" id="auth-dlg-close" aria-label="Cerrar ventana">
              ${Icons.svg('close', 18)}
            </button>
          </div>

          <div class="dialog-body">
            <div class="auth-tabs" role="tablist" aria-label="Opciones de acceso">
              <button
                type="button"
                role="tab"
                aria-selected="${this.mode === 'login' ? 'true' : 'false'}"
                class="auth-tab ${this.mode === 'login' ? 'active' : ''}"
                data-auth-mode="login"
              >
                ${I18n.t('auth_tab_login')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected="${this.mode === 'register' ? 'true' : 'false'}"
                class="auth-tab ${this.mode === 'register' ? 'active' : ''}"
                data-auth-mode="register"
              >
                ${I18n.t('auth_tab_register')}
              </button>
            </div>

            ${this.mode === 'register'
              ? html`
                  <form id="auth-register-form" novalidate>
                    <p class="form-hint" style="margin-bottom:0.9rem;">
                      Elige el tipo de cuenta con el que deseas registrarte: <strong>Ciudadano/a</strong> o <strong>Personal de Ayuntamiento</strong>.
                    </p>
                    <div class="form-group">
                      <label class="form-label" for="reg-role">${I18n.t('auth_role_label')}</label>
                      <select id="reg-role" name="role" class="form-control">
                        <option value="citizen" selected>${I18n.t('role_citizen')}</option>
                        <option value="admin">${I18n.t('role_admin')}</option>
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="reg-name">${I18n.t('auth_name_label')}</label>
                      <input id="reg-name" name="name" type="text" class="form-control" required autocomplete="name" placeholder="Ej. María Márquez" />
                    </div>
                    <div class="editorial-grid-2">
                      <div class="form-group">
                        <label class="form-label" for="reg-email">${I18n.t('auth_email_label')}</label>
                        <input id="reg-email" name="email" type="email" class="form-control" required autocomplete="email" placeholder="tu@correo.es" />
                      </div>
                      <div class="form-group">
                        <label class="form-label" for="reg-phone">${I18n.t('auth_phone_label')}</label>
                        <input id="reg-phone" name="phone" type="tel" class="form-control" autocomplete="tel" placeholder="+34 600 000 000" />
                      </div>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="reg-password">${I18n.t('auth_pwd_label')}</label>
                      <input id="reg-password" name="password" type="password" class="form-control" required minlength="6" autocomplete="new-password" placeholder="••••••••" />
                      <span id="reg-pwd-strength" class="form-hint"></span>
                    </div>
                    <div class="form-group">
                      <label class="checkbox-row" for="reg-gdpr">
                        <input id="reg-gdpr" name="consent" type="checkbox" required />
                        <span>
                          ${I18n.t('cookie_policy')}
                          <button type="button" class="sidebar-legal-btn" id="auth-open-privacy">${I18n.t('footer_privacy')}</button>
                        </span>
                      </label>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">${I18n.t('auth_submit_reg')}</button>
                  </form>
                `
              : html`
                  <form id="auth-login-form" novalidate>
                    <div class="form-group">
                      <label class="form-label" for="login-email">${I18n.t('auth_email_label')}</label>
                      <input id="login-email" name="email" type="email" class="form-control" required autocomplete="email" placeholder="correo@ejemplo.es" />
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="login-password">${I18n.t('auth_pwd_label')}</label>
                      <input id="login-password" name="password" type="password" class="form-control" required autocomplete="current-password" placeholder="••••••••" />
                    </div>
                    <button type="submit" class="btn btn-primary btn-block" id="login-submit-btn">
                      ${I18n.t('auth_submit_login')}
                    </button>
                    <p class="form-hint" style="margin-top:0.85rem; text-align:center;">
                      El sistema detecta automáticamente en servidor si tu cuenta corresponde a <strong>Ciudadano/a</strong> o <strong>Personal de Ayuntamiento</strong>.
                    </p>
                  </form>
                `}
          </div>
        </div>
      `
    );

    const finish = () => {
      dialogEl.close();
      if (onSuccess) onSuccess();
    };

    dialogEl.querySelector('#auth-dlg-close')?.addEventListener('click', () => dialogEl.close());

    dialogEl.querySelectorAll('[data-auth-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.mode = btn.dataset.authMode;
        this.openModal(dialogEl, { onSuccess, onOpenLegal });
      });
    });

    dialogEl.querySelector('#auth-open-privacy')?.addEventListener('click', () => {
      if (onOpenLegal) onOpenLegal('privacy');
    });

    const pwdInput = dialogEl.querySelector('#reg-password');
    const pwdHint = dialogEl.querySelector('#reg-pwd-strength');
    if (pwdInput && pwdHint) {
      pwdInput.addEventListener('input', () => {
        const res = Security.evaluatePasswordStrength(pwdInput.value);
        pwdHint.textContent = `Fortaleza: ${res.label}`;
      });
    }

    dialogEl.querySelector('#auth-login-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const btn = dialogEl.querySelector('#login-submit-btn');
      if (btn) btn.disabled = true;
      const fd = new FormData(ev.currentTarget);
      try {
        const user = await AuthService.login(String(fd.get('email') || ''), String(fd.get('password') || ''));
        NotificationService.showToast(
          `Hola, ${user.name}`,
          `Sesión iniciada como ${AuthService.getRoleLabel(user.role)}.`,
          'success'
        );
        finish();
      } catch (err) {
        NotificationService.showToast('No se pudo iniciar sesión', err.message, 'error');
        if (btn) btn.disabled = false;
      }
    });

    dialogEl.querySelector('#auth-register-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.currentTarget);
      try {
        const user = await AuthService.register({
          name: String(fd.get('name') || ''),
          email: String(fd.get('email') || ''),
          phone: String(fd.get('phone') || ''),
          password: String(fd.get('password') || ''),
          role: String(fd.get('role') || 'citizen'),
          consentAccepted: fd.get('consent') === 'on'
        });
        NotificationService.showToast(
          'Cuenta creada',
          `Sesión iniciada como ${AuthService.getRoleLabel(user.role)}.`,
          'success'
        );
        finish();
      } catch (err) {
        NotificationService.showToast('Revisa los datos', err.message, 'error');
      }
    });

    if (!dialogEl.open) dialogEl.showModal();
  }
};
