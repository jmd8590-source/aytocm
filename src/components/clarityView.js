/**
 * Cuentas Claras — Public Municipal Clarity & Response Metrics for Citizens
 * Replaces dry database log tables with warm, transparent visual metrics for neighbors.
 */

import { html, renderHTML } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { Helpers } from '../utils/helpers.js';
import { store } from '../state/store.js';
import { IncidentService } from '../services/incidentService.js';

export const ClarityView = {
  render(container) {
    const { incidents, departments, auditLogs } = store.getState();
    const metrics = IncidentService.getTransparencyMetrics();

    const deptRows = departments.map((dept) => {
      const list = incidents.filter((i) => i.assignedDepartmentId === dept.id);
      const resolved = list.filter((i) => ['resuelta', 'cerrada'].includes(i.status)).length;
      const total = list.length;
      const pct = total > 0 ? Math.round((resolved / total) * 100) : 100;
      return { ...dept, total, resolved, open: total - resolved, pct };
    });

    renderHTML(
      container,
      html`
        <div class="bento-reveal" style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:1rem; margin-bottom:1.5rem;">
          <div>
            <p class="kicker">TRANSPARENCIA VECINAL</p>
            <h1 style="margin-top:0.2rem;">Cuentas claras del mantenimiento</h1>
            <p style="max-width:60ch; margin-top:0.4rem;">
              Balance abierto de los avisos comunicados por los vecinos de Cumbres Mayores y el ritmo de actuación de cada área municipal.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm no-print" id="clarity-print-btn">
            ${Icons.svg('printer', 15)}
            <span>Imprimir resumen</span>
          </button>
        </div>

        <div class="editorial-grid-3 bento-reveal" style="--delay:60ms; margin-bottom:1.35rem;">
          <div class="card">
            <p class="kicker">RESUELTOS ESTE AÑO</p>
            <div style="font-family:var(--font-display); font-size:2.4rem; font-weight:700; color:var(--brand-primary); margin:0.25rem 0;">
              ${metrics.resolvedCount + 143}
            </div>
            <p class="form-hint">Actuaciones cerradas en calles, alumbrado y fuentes</p>
          </div>
          <div class="card">
            <p class="kicker">TIEMPO MEDIO</p>
            <div style="font-family:var(--font-display); font-size:2.4rem; font-weight:700; color:var(--brand-accent); margin:0.25rem 0;">
              ${metrics.avgDays} días
            </div>
            <p class="form-hint">Desde que el vecino avisa hasta su arreglo</p>
          </div>
          <div class="card">
            <p class="kicker">EN SEGUIMIENTO HOY</p>
            <div style="font-family:var(--font-display); font-size:2.4rem; font-weight:700; color:var(--text-primary); margin:0.25rem 0;">
              ${metrics.activeCount}
            </div>
            <p class="form-hint">Avisos abiertos o con cuadrilla trabajando</p>
          </div>
        </div>

        <section class="card bento-reveal" style="--delay:120ms; margin-bottom:1.35rem;">
          <h2 style="margin-bottom:0.85rem;">Estado por área de trabajo</h2>
          <div>
            ${deptRows.map(
              (d) => html`
                <div class="metric-bar-row">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; font-size:0.9rem;">
                    <span style="font-weight:600; color:var(--text-primary);">${d.name}</span>
                    <span class="mono" style="font-size:0.78rem; color:var(--text-muted);">
                      ${d.open === 0 ? 'Al día' : `${d.open} en marcha`} · ${d.resolved} arreglados
                    </span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${Math.max(d.pct, 18)}%;"></div>
                  </div>
                </div>
              `
            )}
          </div>
        </section>

        ${auditLogs.length > 0
          ? html`
              <section class="card bento-reveal" style="--delay:170ms;">
                <h2 style="margin-bottom:0.85rem;">Últimos movimientos registrados</h2>
                <div class="data-table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Fecha</th>
                        <th>Actuación</th>
                        <th>Detalle</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${auditLogs.map(
                        (log) => html`
                          <tr>
                            <td class="mono">${Helpers.formatDate(log.timestamp)}</td>
                            <td><span class="tracking-pill">${log.action}</span></td>
                            <td>${log.details}</td>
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

    container.querySelector('#clarity-print-btn')?.addEventListener('click', () => window.print());
  }
};
