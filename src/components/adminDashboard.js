/**
 * Panel Operativo y de Administración según Rol:
 * - `maintenance` (Personal de mantenimiento): cola de trabajo para cambiar el estado de incidencias, notas y foto de arreglo.
 * - `admin` (Corporación del Ayuntamiento): visión global, métricas por área, exportación PDF para el Pleno, asignación de los 3 roles
 *   y ALERTA DE MÁXIMA VISIBILIDAD A PANTALLA COMPLETA nada más entrar cuando existen incidencias entrantes («Recibida») o entra una nueva.
 */

import { html, renderHTML } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { Helpers } from '../utils/helpers.js';
import { store } from '../state/store.js';
import { AuthService } from '../services/authService.js';
import { IncidentService } from '../services/incidentService.js';
import { NotificationService } from '../services/notificationService.js';
import { humanStatusLabel } from './homeView.js';

export const AdminDashboard = {
  // Tracks which incoming (`recibida`) incident IDs have been acknowledged during the current visit inside the Admin Panel.
  // Resetting on route entry guarantees that whenever an Administrator enters the panel while incoming incidents exist,
  // or whenever a new incident arrives in real time, the full-screen urgent alert commands immediate attention.
  acknowledgedInCurrentVisit: new Set(),
  forceShowAlert: false,

  notifyPanelEntered() {
    this.acknowledgedInCurrentVisit.clear();
  },

  async render(container, { onOpenIncident, onRefresh }) {
    if (!AuthService.canChangeStatus()) {
      renderHTML(
        container,
        html`
          <div class="card">
            <h2>Área reservada al personal municipal</h2>
            <p style="margin-top:0.5rem;">
              Esta sección solo está disponible para el <strong>Personal de mantenimiento</strong> y miembros de la <strong>Corporación del Ayuntamiento</strong>.
            </p>
          </div>
        `
      );
      return;
    }

    const isAdmin = AuthService.isAdmin();
    if (isAdmin && store.getState().usersDirectory.length === 0) {
      try {
        await AuthService.loadUsersDirectory();
      } catch {
        // Ignore initial directory fetch error
      }
    }

    const { incidents, departments, usersDirectory } = store.getState();
    const metrics = IncidentService.getTransparencyMetrics();

    // Incoming incidents awaiting initial attention (`status === 'recibida'`)
    const incomingIncidents = incidents.filter((i) => i.status === 'recibida');
    const unacknowledgedIncoming = incomingIncidents.filter((i) => !this.acknowledgedInCurrentVisit.has(i.id));
    const showFullscreenAlert =
      isAdmin && (this.forceShowAlert || unacknowledgedIncoming.length > 0) && incomingIncidents.length > 0;

    const deptStats = departments.map((dept) => {
      const deptIncs = incidents.filter((i) => i.assignedDepartmentId === dept.id);
      const resolved = deptIncs.filter((i) => ['resuelta', 'cerrada'].includes(i.status));
      const durations = resolved
        .filter((i) => i.createdAt && (i.resolvedAt || i.updatedAt))
        .map((i) => (new Date(i.resolvedAt || i.updatedAt) - new Date(i.createdAt)) / 86400000)
        .filter((d) => d >= 0);
      const avg = durations.length ? (durations.reduce((a, b) => a + b, 0) / durations.length).toFixed(1) : '—';
      return {
        ...dept,
        total: deptIncs.length,
        open: deptIncs.length - resolved.length,
        resolved: resolved.length,
        avgDays: avg
      };
    });

    renderHTML(
      container,
      html`
        <!-- ALERTA A PANTALLA COMPLETA PARA EL ADMINISTRADOR AL ENTRAR CUANDO HAY INCIDENCIAS NUEVAS -->
        ${showFullscreenAlert
          ? html`
              <div
                class="admin-fullscreen-alert-backdrop no-print"
                id="admin-fullscreen-alert"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="admin-alert-headline"
              >
                <div class="admin-fullscreen-alert-panel">
                  <div class="admin-alert-top-strip">
                    <div class="admin-alert-beacon-pill">
                      <span class="admin-urgent-dot" aria-hidden="true"></span>
                      <span>AVISO PRIORITARIO · ENTRADA DE INCIDENCIAS</span>
                    </div>
                    <span class="mono" style="font-size:0.78rem; opacity:0.9;">CORPORACIÓN MUNICIPAL DE CUMBRES MAYORES</span>
                  </div>

                  <div class="admin-alert-body">
                    <h2 id="admin-alert-headline" class="admin-alert-title">
                      ${incomingIncidents.length === 1
                        ? '¡Atención! Ha entrado 1 incidencia nueva pendiente de asignar'
                        : `¡Atención! Hay ${incomingIncidents.length} incidencias nuevas pendientes de asignar`}
                    </h2>
                    <p style="font-size:0.96rem; color:var(--text-secondary); max-width:68ch; margin-bottom:1.25rem;">
                      Se han registrado avisos vecinales en estado <strong>Recibida</strong> que requieren revisión o asignación al personal de mantenimiento municipal.
                    </p>

                    <div class="admin-alert-incidents-list">
                      ${incomingIncidents.slice(0, 4).map(
                        (inc) => html`
                          <article class="admin-alert-incident-row">
                            <div>
                              <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.3rem;">
                                <span class="tracking-pill" style="background:#991B1B; color:#FFFDF9; border-color:#991B1B;">
                                  ${inc.trackingCode}
                                </span>
                                <span class="trail-spec-chip">
                                  ${store.getCategoryName(inc.category)}
                                </span>
                                <span class="mono" style="font-size:0.75rem; color:var(--text-muted);">
                                  ${Helpers.getRelativeTime(inc.createdAt)}
                                </span>
                              </div>
                              <h3 style="font-size:1.12rem; margin-bottom:0.2rem;">${inc.title}</h3>
                              <p style="font-size:0.86rem; margin-bottom:0.2rem;">${inc.description}</p>
                              <div style="font-size:0.8rem; font-weight:600; color:var(--brand-accent);">
                                Ubicación: ${inc.address}
                              </div>
                            </div>

                            <div style="display:flex; flex-direction:column; gap:0.45rem; flex-shrink:0;">
                              <button type="button" class="btn btn-accent btn-sm" data-alert-open-inc="${inc.id}">
                                <span>Revisar incidencia ahora</span>
                                ${Icons.svg('arrowRight', 14)}
                              </button>
                              <button type="button" class="btn btn-secondary btn-sm" data-alert-assign-inc="${inc.id}">
                                ${Icons.svg('check', 14)}
                                <span>Pasar a «En revisión»</span>
                              </button>
                            </div>
                          </article>
                        `
                      )}
                    </div>

                    <div class="admin-alert-footer">
                      <span style="font-size:0.81rem; color:var(--text-muted);">
                        Si entra otra incidencia nueva mientras gestionas el portal, este aviso volverá a activarse automáticamente.
                      </span>
                      <button type="button" class="btn btn-primary btn-lg" id="dismiss-admin-fullscreen-alert">
                        ${Icons.svg('shield', 18)}
                        <span>Entendido · Ir al Panel de Administrador</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            `
          : ''}

        <div class="bento-reveal" style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:1rem; margin-bottom:1.35rem;">
          <div>
            <p class="kicker">${isAdmin ? 'CORPORACIÓN DEL AYUNTAMIENTO · ADMINISTRACIÓN' : 'BRIGADA Y PERSONAL DE MANTENIMIENTO'}</p>
            <h1 style="margin-top:0.2rem;">
              ${isAdmin ? 'Panel de la Corporación Municipal' : 'Gestión de estados de incidencias'}
            </h1>
            <p style="max-width:62ch; margin-top:0.35rem;">
              ${isAdmin
                ? 'Control global del municipio, tiempos de resolución por área, informe para el Pleno y asignación de roles a empleados y corporación.'
                : 'Selecciona cualquier incidencia para actualizar su estado, añadir notas de reparación o adjuntar la fotografía del arreglo.'}
            </p>
          </div>

          ${isAdmin
            ? html`
                <button type="button" class="btn btn-primary no-print" id="admin-print-pdf">
                  ${Icons.svg('printer', 16)}
                  <span>Exportar informe PDF (Pleno)</span>
                </button>
              `
            : ''}
        </div>

        <!-- BANDA PERSISTENTE DE ALTA VISIBILIDAD EN EL PANEL CUANDO EXISTEN INCIDENCIAS ENTRANTES -->
        ${isAdmin && incomingIncidents.length > 0
          ? html`
              <section class="admin-incoming-banner no-print" aria-label="Aviso de incidencias nuevas sin asignar">
                <div style="display:flex; align-items:center; gap:0.85rem;">
                  <div class="admin-banner-bell" aria-hidden="true">
                    ${Icons.svg('bell', 21)}
                  </div>
                  <div>
                    <div style="font-weight:700; font-size:0.98rem; color:#7F1D1D;">
                      ${incomingIncidents.length === 1
                        ? '1 incidencia nueva en estado «Recibida» esperando atención'
                        : `${incomingIncidents.length} incidencias nuevas en estado «Recibida» esperando atención`}
                    </div>
                    <div style="font-size:0.83rem; color:#991B1B;">
                      Última entrada: <strong>${incomingIncidents[0].trackingCode}</strong> — ${incomingIncidents[0].title} (${incomingIncidents[0].address})
                    </div>
                  </div>
                </div>
                <button type="button" class="btn btn-accent btn-sm" id="reopen-admin-fullscreen-alert">
                  <span>Destacar a pantalla completa</span>
                </button>
              </section>
            `
          : ''}

        <div class="editorial-grid-3 bento-reveal" style="--delay:50ms; margin-bottom:1.5rem;">
          <div class="card">
            <p class="kicker">ABIERTAS / EN MARCHA</p>
            <div style="font-family:var(--font-display); font-size:2.2rem; font-weight:700; color:var(--brand-accent); margin-top:0.2rem;">
              ${metrics.activeCount}
            </div>
            <p class="form-hint">Pendientes de actuación o en curso</p>
          </div>
          <div class="card">
            <p class="kicker">RESUELTAS</p>
            <div style="font-family:var(--font-display); font-size:2.2rem; font-weight:700; color:var(--brand-primary); margin-top:0.2rem;">
              ${metrics.resolvedCount}
            </div>
            <p class="form-hint">Cerradas en la base de datos activa</p>
          </div>
          <div class="card">
            <p class="kicker">TIEMPO MEDIO</p>
            <div style="font-family:var(--font-display); font-size:2.2rem; font-weight:700; color:var(--text-primary); margin-top:0.2rem;">
              ${metrics.avgDays} días
            </div>
            <p class="form-hint">Desde recepción hasta cierre</p>
          </div>
        </div>

        <section class="card bento-reveal" style="--delay:100ms; margin-bottom:1.5rem;">
          <h2 style="margin-bottom:0.85rem;">Cola de incidencias municipales (cambio rápido de estado)</h2>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Incidencia y ubicación</th>
                  <th>Tipo</th>
                  <th>Estado actual</th>
                  <th class="no-print">Cambiar estado</th>
                  <th class="no-print">Ficha / Foto</th>
                </tr>
              </thead>
              <tbody>
                ${incidents.map(
                  (inc) => html`
                    <tr class="${inc.status === 'recibida' ? 'admin-row-incoming' : ''}">
                      <td class="mono">
                        ${inc.trackingCode}
                        ${inc.status === 'recibida' ? html`<span class="admin-new-pill">NUEVA</span>` : ''}
                      </td>
                      <td>
                        <div style="font-weight:600;">${inc.title}</div>
                        <div class="form-hint">${inc.address}</div>
                      </td>
                      <td><span class="trail-spec-chip">${store.getCategoryName(inc.category)}</span></td>
                      <td><span class="badge badge-${inc.status}">${humanStatusLabel(inc.status)}</span></td>
                      <td class="no-print">
                        <label class="sr-only" for="qst-${inc.id}">Cambiar estado de ${inc.trackingCode}</label>
                        <select id="qst-${inc.id}" class="form-control" data-quick-status="${inc.id}" style="width:auto; padding:0.38rem 0.65rem; font-size:0.82rem;">
                          ${['recibida', 'en_revision', 'asignada', 'en_proceso', 'resuelta', 'cerrada'].map(
                            (st) => html`<option value="${st}" ${inc.status === st ? 'selected' : ''}>${humanStatusLabel(st)}</option>`
                          )}
                        </select>
                      </td>
                      <td class="no-print">
                        <button type="button" class="btn btn-secondary btn-sm" data-admin-open="${inc.id}">
                          Notas / Foto
                        </button>
                      </td>
                    </tr>
                  `
                )}
              </tbody>
            </table>
          </div>
        </section>

        ${isAdmin
          ? html`
              <section class="card bento-reveal" style="--delay:140ms; margin-bottom:1.5rem;">
                <h2 style="margin-bottom:0.85rem;">Rendimiento por área municipal</h2>
                <div class="data-table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Área municipal</th>
                        <th>En marcha</th>
                        <th>Resueltas</th>
                        <th>Tiempo medio (días)</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${deptStats.map(
                        (d) => html`
                          <tr>
                            <td style="font-weight:600;">${d.name}</td>
                            <td class="mono">${d.open}</td>
                            <td class="mono">${d.resolved}</td>
                            <td class="mono">${d.avgDays}</td>
                          </tr>
                        `
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              <section class="card bento-reveal no-print" style="--delay:180ms;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.65rem;">
                  <h2>Roles de usuarios (Exclusivo Corporación del Ayuntamiento)</h2>
                  <button type="button" class="btn btn-secondary btn-sm" id="admin-reload-users">
                    ${Icons.svg('users', 14)}
                    <span>Actualizar listado</span>
                  </button>
                </div>
                <p class="form-hint" style="margin-bottom:1rem;">
                  <strong>Ciudadano/a:</strong> solo informarse, ver y añadir incidencias ·
                  <strong>Personal de mantenimiento:</strong> cambiar el estado de incidencias ·
                  <strong>Corporación del Ayuntamiento (Admin):</strong> acceso total exclusivo para miembros de la corporación.
                </p>

                <div class="data-table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Nombre</th>
                        <th>Correo</th>
                        <th>Rol asignado</th>
                        <th>Cambiar rol</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${usersDirectory.map(
                        (u) => html`
                          <tr>
                            <td style="font-weight:600;">${u.name}</td>
                            <td class="mono">${u.email}</td>
                            <td>${AuthService.getRoleLabel(u.role)}</td>
                            <td>
                              <label class="sr-only" for="role-${u.uid}">Rol de ${u.name}</label>
                              <select id="role-${u.uid}" class="form-control" data-role-select="${u.uid}" style="width:auto; padding:0.38rem 0.65rem; font-size:0.82rem;">
                                <option value="citizen" ${u.role === 'citizen' ? 'selected' : ''}>Ciudadano/a</option>
                                <option value="maintenance" ${u.role === 'maintenance' ? 'selected' : ''}>Personal de mantenimiento</option>
                                <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>Corporación del Ayuntamiento (Admin)</option>
                              </select>
                            </td>
                          </tr>
                        `
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            `
          : ''}
      `
    );

    const acknowledgeAllCurrentIncoming = () => {
      for (const inc of incomingIncidents) {
        this.acknowledgedInCurrentVisit.add(inc.id);
      }
      this.forceShowAlert = false;
    };

    container.querySelector('#dismiss-admin-fullscreen-alert')?.addEventListener('click', () => {
      acknowledgeAllCurrentIncoming();
      this.render(container, { onOpenIncident, onRefresh });
    });

    const alertBackdrop = container.querySelector('#admin-fullscreen-alert');
    if (alertBackdrop) {
      alertBackdrop.addEventListener('click', (ev) => {
        if (ev.target === alertBackdrop) {
          acknowledgeAllCurrentIncoming();
          this.render(container, { onOpenIncident, onRefresh });
        }
      });
      const onEsc = (ev) => {
        if (ev.key === 'Escape') {
          window.removeEventListener('keydown', onEsc);
          acknowledgeAllCurrentIncoming();
          this.render(container, { onOpenIncident, onRefresh });
        }
      };
      window.addEventListener('keydown', onEsc, { once: true });
    }

    container.querySelector('#reopen-admin-fullscreen-alert')?.addEventListener('click', () => {
      this.forceShowAlert = true;
      this.render(container, { onOpenIncident, onRefresh });
    });

    container.querySelectorAll('[data-alert-open-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.alertOpenInc;
        acknowledgeAllCurrentIncoming();
        this.render(container, { onOpenIncident, onRefresh });
        onOpenIncident(id);
      });
    });

    container.querySelectorAll('[data-alert-assign-inc]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          btn.disabled = true;
          await IncidentService.updateStatus(btn.dataset.alertAssignInc, 'en_revision');
          this.render(container, { onOpenIncident, onRefresh });
        } catch (err) {
          NotificationService.showToast('Error al actualizar estado', err.message, 'error');
          btn.disabled = false;
        }
      });
    });

    container.querySelector('#admin-print-pdf')?.addEventListener('click', () => window.print());

    container.querySelectorAll('[data-admin-open]').forEach((btn) => {
      btn.addEventListener('click', () => onOpenIncident(btn.dataset.adminOpen));
    });

    container.querySelectorAll('[data-quick-status]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        try {
          await IncidentService.updateStatus(sel.dataset.quickStatus, sel.value);
          this.render(container, { onOpenIncident, onRefresh });
        } catch (err) {
          NotificationService.showToast('Error al cambiar estado', err.message, 'error');
        }
      });
    });

    container.querySelector('#admin-reload-users')?.addEventListener('click', async () => {
      try {
        await AuthService.loadUsersDirectory();
        this.render(container, { onOpenIncident, onRefresh });
      } catch (err) {
        NotificationService.showToast('Error al cargar usuarios', err.message, 'error');
      }
    });

    container.querySelectorAll('[data-role-select]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        try {
          await AuthService.updateUserRole(sel.dataset.roleSelect, sel.value);
          NotificationService.showToast('Rol actualizado', 'El permiso ya se ha guardado en la base de datos.', 'success');
          this.render(container, { onOpenIncident, onRefresh });
        } catch (err) {
          NotificationService.showToast('Permiso denegado', err.message, 'error');
        }
      });
    });
  }
};
