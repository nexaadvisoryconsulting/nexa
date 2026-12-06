import { esc } from './lib-util.mjs';
import { plans, services } from './content/outsourcing.mjs';

export const engagementTypes = ['Business finance outsourcing', 'White-label accounting', 'Fixed-scope project', 'Not sure'];
export const supportLevels = [
  ['monthly', 'Monthly books and reports'],
  ['fortnightly', 'Fortnightly or payroll (up to 5)'],
  ['weekly', 'Weekly, forecasts or payroll (up to 10)'],
  ['custom', 'Multiple entities or payroll over 10'],
];
export const volumes = ['Up to 60 per month', '61–180 per month', '181–350 per month', 'More than 350 per month', 'Not sure'];

function input(name, label, { type = 'text', autocomplete = '', limit = 120, required = false } = {}) {
  return `<label>${label}<input name="${name}" type="${type}" maxlength="${limit}"${autocomplete ? ` autocomplete="${autocomplete}"` : ''}${required ? ' required' : ''}></label>`;
}
function select(name, label, choices) {
  return `<label>${label}<select name="${name}"><option value="">Select…</option>${choices.map(([value, title = value]) => `<option value="${esc(value)}">${esc(title)}</option>`).join('')}</select></label>`;
}
export function quoteForm(type = 'proposal') {
  const isQuote = type === 'proposal';
  return `<form class="form" action="/api/enquiry" method="post" data-enquiry data-success="Thank you. NEXA has received your enquiry.">
    <input type="hidden" name="form_name" value="${type}"><p class="hp" aria-hidden="true"><label>Leave this blank <input name="_gotcha" tabindex="-1" autocomplete="off"></label></p>
    <div class="row">${input('full_name', 'Full name', { autocomplete: 'name', required: true })}${input('work_email', 'Business email', { type: 'email', autocomplete: 'email', limit: 254, required: true })}</div>
    <div class="row">${input('company_name', 'Company', { autocomplete: 'organization', required: isQuote })}${input('country', 'Country', { autocomplete: 'country-name', required: true })}</div>
    <div class="row">${select('engagement_model', 'Type of support', engagementTypes.map(x => [x]))}${select('service', 'Service', services.map(x => [x.slug, x.title]))}</div>
    ${isQuote ? `<div class="row">${select('estimated_workload', 'Transaction volume', volumes.map(x => [x]))}${select('plan', 'Monthly plan', plans.map(x => [x.slug, x.name]))}</div>` : ''}
    ${isQuote ? select('support', 'Reporting frequency or payroll needs', supportLevels) + '\n    ' : ''}<label>What would you like help with?<textarea name="message" minlength="10" maxlength="4000" required></textarea></label>
    <p class="muted">Please share a summary. Keep financial records and login details out of this form.</p>
    <label class="check"><input type="checkbox" name="consent" required value="yes"> <span>I agree to NEXA using my details to respond, as described in the <a href="/privacy-policy">Privacy Policy</a>.</span></label>
    <div class="form-status" role="status" aria-live="polite"></div><button class="btn btn--navy" type="submit"><span class="lbl">${isQuote ? 'Request a Quote' : 'Send Enquiry'}</span></button>
  </form>`;
}
