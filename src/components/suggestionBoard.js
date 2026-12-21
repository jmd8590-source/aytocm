/**
 * Propuestas Vecinales — Open to browse, smooth Auth modal when voting or proposing
 */

import { html, renderHTML } from '../utils/security.js';
import { Icons } from '../utils/icons.js';
import { I18n } from '../utils/i18n.js';
import { Helpers } from '../utils/helpers.js';
import { store } from '../state/store.js';
import { AuthService } from '../services/authService.js';
import { SuggestionService } from '../services/suggestionService.js';
import { NotificationService } from '../services/notificationService.js';

export const SuggestionBoard = {
  render(container, { onRefresh, onRequireAuth }) {
    const { suggestions } = store.getState();
    const user = AuthService.getCurrentUser();
    const isAdmin = AuthService.isAdmin();

    renderHTML(
      container,
      html`
        <div class="bento-reveal" style="margin-bottom:1.5rem;">
          <p class="kicker">${I18n.t('sug_kicker')}</p>
          <h1 style="margin-top:0.2rem;">${I18n.t('sug_title')}</h1>
          <p style="max-width:60ch; margin-top:0.4rem;">
            ${I18n.t('sug_sub')}
          </p>
        </div>

        <form id="new-suggestion-form" class="card bento-reveal" style="--delay:60ms; margin-bottom:1.5rem;">
          <h2 style="font-size:1.22rem; margin-bottom:1rem;">${I18n.t('sug_form_title')}</h2>
          <div class="editorial-grid-2">
            <div class="form-group">
              <label class="form-label" for="sug-title">${I18n.t('sug_field_title')}</label>
              <input id="sug-title" name="title" type="text" class="form-control" required maxlength="180" placeholder="${I18n.t('sug_field_title_ph')}" />
            </div>
            <div class="form-group">
              <label class="form-label" for="sug-budget">${I18n.t('sug_field_budget')}</label>
              <input id="sug-budget" name="budgetEstimate" type="text" class="form-control" maxlength="100" placeholder="${I18n.t('sug_field_budget_ph')}" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="sug-desc">${I18n.t('sug_field_desc')}</label>
            <textarea id="sug-desc" name="description" class="form-control" required maxlength="2000" placeholder="${I18n.t('sug_field_desc_ph')}"></textarea>
          </div>
          <button type="submit" class="btn btn-primary">
            ${Icons.svg('bulb', 17)}
            <span>${AuthService.canCreateIncident() ? I18n.t('sug_submit') : I18n.t('sug_submit_auth')}</span>
          </button>
        </form>

        <div style="display:flex; flex-direction:column; gap:1.1rem;">
          ${suggestions.map((sug, idx) => {
            const voted = Boolean(user && Array.isArray(sug.voterUserIds) && sug.voterUserIds.includes(user.uid));
            return html`
              <article class="card bento-reveal" style="--delay:${Math.min(100 + idx * 50, 260)}ms;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; flex-wrap:wrap;">
                  <div style="flex:1; min-width:240px;">
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.45rem;">
                      <span class="badge badge-${sug.status === 'aprobada' ? 'resuelta' : 'en_revision'}">${I18n.suggestionStatusLabel(sug.status)}</span>
                      <span class="tracking-pill">${sug.budgetEstimate || I18n.t('sug_status_en_estudio')}</span>
                      ${sug.convertedToProject ? html`<span class="badge badge-resuelta">${I18n.t('sug_selected')}</span>` : ''}
                    </div>
                    <h2 style="font-size:1.22rem; margin-bottom:0.35rem;">${sug.title}</h2>
                    <p style="font-size:0.9rem; margin-bottom:0.5rem;">${sug.description}</p>
                    <p class="form-hint">${I18n.t('sug_by', { name: sug.authorName || '—', date: Helpers.formatDate(sug.createdAt, false) })}</p>
                  </div>

                  <button type="button" class="btn ${voted ? 'btn-primary' : 'btn-secondary'}" data-vote-sug="${sug.id}">
                    ${Icons.svg('thumbsUp', 16)}
                    <span>${I18n.t('sug_vote')}</span>
                    <strong class="mono">${sug.votesCount || 0}</strong>
                  </button>
                </div>

                ${sug.officialResponse
                  ? html`
                      <div class="callout callout-success" style="margin-top:1rem;">
                        ${Icons.svg('check', 16)}
                        <div>
                          <strong>${I18n.t('sug_official_note')}</strong>
                          <div>${sug.officialResponse}</div>
                        </div>
                      </div>
                    `
                  : ''}

                ${isAdmin
                  ? html`
                      <form class="sug-respond-form" data-sug-id="${sug.id}" style="margin-top:1rem; padding-top:1rem; border-top:1px solid var(--border-hairline); display:flex; gap:0.5rem; flex-wrap:wrap;">
                        <label class="sr-only" for="resp-${sug.id}">${I18n.t('sug_official_note')}</label>
                        <input id="resp-${sug.id}" name="response" type="text" class="form-control" style="flex:1; min-width:200px;" placeholder="${I18n.t('inc_staff_notes_ph')}" value="${sug.officialResponse || ''}" />
                        <label class="sr-only" for="st-${sug.id}">${I18n.t('inc_staff_status')}</label>
                        <select id="st-${sug.id}" name="status" class="form-control" style="width:auto;">
                          ${['recibida', 'en_estudio', 'aprobada', 'en_ejecucion', 'rechazada'].map(
                            (st) => html`<option value="${st}" ${sug.status === st ? 'selected' : ''}>${I18n.suggestionStatusLabel(st)}</option>`
                          )}
                        </select>
                        <button type="submit" class="btn btn-primary btn-sm">${I18n.t('sug_save_response')}</button>
                      </form>
                    `
                  : ''}
              </article>
            `;
          })}
        </div>
      `
    );

    container.querySelector('#new-suggestion-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!AuthService.canCreateIncident()) {
        if (onRequireAuth) onRequireAuth();
        return;
      }
      const fd = new FormData(ev.currentTarget);
      try {
        await SuggestionService.createSuggestion({
          title: String(fd.get('title') || ''),
          description: String(fd.get('description') || ''),
          budgetEstimate: String(fd.get('budgetEstimate') || 'En valoración')
        });
        ev.currentTarget.reset();
        onRefresh();
      } catch (err) {
        NotificationService.showToast('Revisa los datos', err.message, 'error');
      }
    });

    container.querySelectorAll('[data-vote-sug]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const res = await SuggestionService.toggleVote(btn.dataset.voteSug, onRequireAuth);
        if (res !== null) onRefresh();
      });
    });

    container.querySelectorAll('.sug-respond-form').forEach((form) => {
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const fd = new FormData(form);
        const status = String(fd.get('status'));
        await SuggestionService.respond(
          form.dataset.sugId,
          String(fd.get('response') || ''),
          status,
          status === 'aprobada' || status === 'en_ejecucion'
        );
        onRefresh();
      });
    });
  }
};
