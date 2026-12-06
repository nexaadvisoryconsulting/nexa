import { createHash } from 'node:crypto';
import { services, plans } from '../../src/content/outsourcing.mjs';
import { engagementTypes, supportLevels, volumes } from '../../src/quote-form.mjs';
import { json, secretKey, sameOrigin, supabase } from '../shared/supabase.mjs';

const fields = {
  full_name: 120, work_email: 254, company_name: 120, country: 120, message: 4000,
  engagement_model: 100, estimated_workload: 100, service: 80, plan: 80, support: 80, source_page: 120,
};
const validation = 'Enter your name, business email, country and a short description, and confirm consent. Quote requests also require a company name.';

function payload(form) {
  const values = {};
  for (const [key, limit] of Object.entries(fields)) {
    const value = form.get(key)?.trim() || '';
    if (value.length > limit) return;
    values[key] = value;
  }
  const type = form.get('form_name');
  if (!['proposal', 'contact'].includes(type) || form.get('consent') !== 'yes' ||
      !values.full_name || !values.country || values.message.length < 10 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.work_email) ||
      (type === 'proposal' && !values.company_name)) return;
  const selectedService = services.find(s => s.slug === values.service);
  const plan = plans.find(p => p.slug === values.plan);
  const support = supportLevels.find(([value]) => value === values.support);
  if ((values.support && !support) || (values.service && !selectedService) || (values.plan && !plan) ||
    (values.engagement_model && !engagementTypes.includes(values.engagement_model)) ||
    (values.estimated_workload && !volumes.includes(values.estimated_workload))) return;
  return {
    type,
    full_name: values.full_name,
    work_email: values.work_email.toLowerCase(),
    company_name: values.company_name || null,
    country: values.country,
    service_required: [selectedService?.title, plan ? `Plan: ${plan.name}` : '', support ? `Support: ${support[1]}` : ''].filter(Boolean).join(' · ') || null,
    estimated_workload: values.estimated_workload || null,
    engagement_model: values.engagement_model || null,
    source_page: /^\/(?:request-a-quote|contact|outsourcing)$/.test(values.source_page) ? values.source_page : null,
    message: values.message,
    privacy_consent: true,
  };
}

export default async function enquiry(request) {
  const asJson = request.headers.get('accept')?.includes('application/json');
  const error = (message, status) => asJson
    ? json({ error: message }, status)
    : new Response(`${message} Please return to the form or email info@nexa.com.np.`, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  const success = () => asJson ? json({ ok: true }, 201) : Response.redirect(new URL('/thank-you', request.url), 303);
  if (request.method !== 'POST') return error('Use the website enquiry form to submit a request.', 405);
  if (!sameOrigin(request)) return error('Use the enquiry form on the NEXA website.', 403);
  if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) return error(validation, 415);
  if (Number(request.headers.get('content-length')) > 54000) return error('The message is too long.', 413);
  const raw = await request.text();
  if (raw.length > 54000) return error('The message is too long.', 413);
  const form = new URLSearchParams(raw);
  if (form.get('_gotcha')) return success();
  const row = payload(form);
  if (!row) return error(validation, 400);
  if (!secretKey()) return error('The online form is temporarily unavailable.', 503);

  // A retry of the same payload inside this window is handled by the CRM's unique hash.
  const window = new Date().toISOString().slice(0, 10);
  const submissionKey = JSON.stringify({ ...row, source_page: undefined, window });
  row.submission_hash = createHash('sha256').update(submissionKey).digest('hex');
  try {
    const response = await supabase('/rest/v1/enquiries', { method: 'POST', body: row, prefer: 'return=minimal', server: true });
    if (response.ok) return success();
    const failure = await response.json().catch(() => ({}));
    if (failure.code === '23505' && String(failure.message).includes('enquiries_submission_hash_key')) return success();
    console.error('Enquiry insert failed', response.status, failure.code || '');
  } catch {
    console.error('Enquiry backend unavailable');
  }
  return error('The form could not be sent. Please try again or contact us by email.', 502);
}

export const config = { rateLimit: { windowLimit: 12, windowSize: 60, aggregateBy: ['ip'] } };
