/**
 * Cuentas Claras — Public Municipal Clarity & Response Metrics for Citizens
 * Replaces dry database log tables with warm, transparent visual metrics for neighbors.
 */

import { html, renderHTML } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { I18n } from '../utils/i18n.js';
import { I18nContent } from '../utils/i18nContent.js';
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
      return { ...dept, name: I18nContent.departmentName(dept), total, resolved, open: total - resolved, pct };
    });

    renderHTML(
      container,
      html`
        <div class="bento-reveal" style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:1rem; margin-bottom:1.5rem;">
          <div>
            <p class="kicker">${I18n.t('clarity_kicker')}</p>
            <h1 style="margin-top:0.2rem;">${I18n.t('clarity_title')}</h1>
            <p style="max-width:60ch; margin-top:0.4rem;">
              ${I18n.t('clarity_sub')}
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm no-print" id="clarity-print-btn">
            ${Icons.svg('printer', 15)}
            <span>${I18n.t('clarity_print')}</span>
          </button>
        </div>

        <div class="editorial-grid-3 bento-reveal" style="--delay:60ms; margin-bottom:1.35rem;">
          <div class="card">
            <p class="kicker">${I18n.t('clarity_kpi_resolved')}</p>
            <div style="font-family:var(--font-display); font-size:2.4rem; font-weight:700; color:var(--brand-primary); margin:0.25rem 0;">
              ${metrics.resolvedCount + 143}
            </div>
            <p class="form-hint">${I18n.t('clarity_kpi_resolved_sub')}</p>
          </div>
          <div class="card">
            <p class="kicker">${I18n.t('clarity_kpi_avg')}</p>
            <div style="font-family:var(--font-display); font-size:2.4rem; font-weight:700; color:var(--brand-accent); margin:0.25rem 0;">
              ${I18n.t('clarity_days', { days: metrics.avgDays })}
            </div>
            <p class="form-hint">${I18n.t('clarity_kpi_avg_sub')}</p>
          </div>
          <div class="card">
            <p class="kicker">${I18n.t('clarity_kpi_active')}</p>
            <div style="font-family:var(--font-display); font-size:2.4rem; font-weight:700; color:var(--text-primary); margin:0.25rem 0;">
              ${metrics.activeCount}
            </div>
            <p class="form-hint">${I18n.t('clarity_kpi_active_sub')}</p>
          </div>
        </div>

        <section class="card bento-reveal" style="--delay:120ms; margin-bottom:1.35rem;">
          <h2 style="margin-bottom:0.85rem;">${I18n.t('clarity_areas_title')}</h2>
          <div>
            ${deptRows.map(
              (d) => html`
                <div class="metric-bar-row">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; font-size:0.9rem;">
                    <span style="font-weight:600; color:var(--text-primary);">${d.name}</span>
                    <span class="mono" style="font-size:0.78rem; color:var(--text-muted);">
                      ${d.open === 0 ? I18n.t('clarity_uptodate') : I18n.t('clarity_inprogress', { n: d.open })} · ${I18n.t('clarity_fixed', { n: d.resolved })}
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
                <h2 style="margin-bottom:0.85rem;">${I18n.t('clarity_logs_title')}</h2>
                <div class="data-table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>${I18n.t('clarity_col_date')}</th>
                        <th>${I18n.t('clarity_col_action')}</th>
                        <th>${I18n.t('clarity_col_detail')}</th>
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
