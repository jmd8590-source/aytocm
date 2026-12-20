/**
 * Citizen & Municipal Account Modal (<dialog>)
 * Connected directly to the live Cloudflare D1 database with server-side PBKDF2 auth.
 */

import { html, renderHTML, Security } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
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
              <div class="sidebar-brand-crest" style="width:34px; height:34px; border-radius:10px;">
                ${Icons.svg('castle', 18)}
              </div>
              <div>
                <h2 style="font-size:1.18rem;">Acceso al Portal de Cumbres Mayores</h2>
                <p class="form-hint">Ciudadanos · Personal de Ayuntamiento</p>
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
                Iniciar sesión
              </button>
              <button
                type="button"
                role="tab"
                aria-selected="${this.mode === 'register' ? 'true' : 'false'}"
                class="auth-tab ${this.mode === 'register' ? 'active' : ''}"
                data-auth-mode="register"
              >
                Crear cuenta
              </button>
            </div>

            ${this.mode === 'register'
              ? html`
                  <form id="auth-register-form" novalidate>
                    <p class="form-hint" style="margin-bottom:0.9rem;">
                      Elige el tipo de cuenta con el que deseas registrarte: <strong>Ciudadano/a</strong> o <strong>Personal de Ayuntamiento</strong>.
                    </p>
                    <div class="form-group">
                      <label class="form-label" for="reg-role">Tipo de cuenta</label>
                      <select id="reg-role" name="role" class="form-control">
                        <option value="citizen" selected>Ciudadano/a — Informarse, avisar de incidencias y publicar alquileres</option>
                        <option value="admin">Personal de Ayuntamiento — Gestión de incidencias, respuestas y panel municipal</option>
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="reg-name">Nombre y apellidos</label>
                      <input id="reg-name" name="name" type="text" class="form-control" required autocomplete="name" placeholder="Ej. María Márquez" />
                    </div>
                    <div class="editorial-grid-2">
                      <div class="form-group">
                        <label class="form-label" for="reg-email">Correo electrónico</label>
                        <input id="reg-email" name="email" type="email" class="form-control" required autocomplete="email" placeholder="tu@correo.es" />
                      </div>
                      <div class="form-group">
                        <label class="form-label" for="reg-phone">Teléfono (opcional)</label>
                        <input id="reg-phone" name="phone" type="tel" class="form-control" autocomplete="tel" placeholder="+34 600 000 000" />
                      </div>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="reg-password">Contraseña</label>
                      <input id="reg-password" name="password" type="password" class="form-control" required minlength="6" autocomplete="new-password" placeholder="Mínimo 6 caracteres" />
                      <span id="reg-pwd-strength" class="form-hint">Combina letras y números para mayor seguridad.</span>
                    </div>
                    <div class="form-group">
                      <label class="checkbox-row" for="reg-gdpr">
                        <input id="reg-gdpr" name="consent" type="checkbox" required />
                        <span>
                          Acepto la Política de Privacidad para gestionar mi cuenta en el portal.
                          <button type="button" class="sidebar-legal-btn" id="auth-open-privacy">Leer política</button>
                        </span>
                      </label>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">Crear cuenta</button>
                  </form>
                `
              : html`
                  <form id="auth-login-form" novalidate>
                    <div class="form-group">
                      <label class="form-label" for="login-email">Correo electrónico</label>
                      <input id="login-email" name="email" type="email" class="form-control" required autocomplete="email" placeholder="correo@ejemplo.es" />
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="login-password">Contraseña</label>
                      <input id="login-password" name="password" type="password" class="form-control" required autocomplete="current-password" placeholder="••••••••" />
                    </div>
                    <button type="submit" class="btn btn-primary btn-block" id="login-submit-btn">
                      Entrar al portal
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
