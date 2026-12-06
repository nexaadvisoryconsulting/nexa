import test from 'node:test';
import assert from 'node:assert/strict';
import enquiry from '../netlify/functions/enquiry.mjs';
import staff from '../netlify/functions/staff-enquiries.mjs';

const site = 'https://www.nexa.com.np';
const lead = { form_name: 'proposal', full_name: 'Sample Contact', work_email: 'staff@example.test', country: 'Australia', company_name: 'Sample Practice', consent: 'yes', message: 'Help with a month-end close.', plan: 'growth', support: 'fortnightly', service: 'financial-reporting' };

function submit(data, { origin = site, accept = 'application/json' } = {}) {
  return new Request(site + '/api/enquiry', { method: 'POST', headers: { origin, accept }, body: new URLSearchParams(data) });
}
test('enquiry validates, maps, writes once, and handles a retry', async t => {
  const restore = process.env.SUPABASE_SECRET_KEY;
  process.env.SUPABASE_SECRET_KEY = 'test-secret';
  t.after(() => {
    if (restore === undefined) delete process.env.SUPABASE_SECRET_KEY;
    else process.env.SUPABASE_SECRET_KEY = restore;
  });
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, request) => {
    assert.equal(url.pathname, '/rest/v1/enquiries');
    assert.equal(request.headers.apikey, 'test-secret');
    assert.equal(request.headers.Prefer, 'return=minimal');
    calls.push(JSON.parse(request.body));
    return calls.length === 1 ? new Response(null, { status: 201 }) : Response.json({
      code: '23505', message: 'duplicate key value violates unique constraint "enquiries_submission_hash_key"',
    }, { status: 409 });
  });
  assert.equal((await enquiry(submit(lead, { origin: 'https://unrelated.example' }))).status, 403);
  assert.equal((await enquiry(submit({ ...lead, consent: '' }))).status, 400);
  assert.equal((await enquiry(submit({ ...lead, service: 'invalid' }))).status, 400);
  assert.equal((await enquiry(submit({ ...lead, support: 'invalid' }))).status, 400);
  assert.equal((await enquiry(submit({ ...lead, _gotcha: 'spam' }))).status, 201);
  assert.equal(calls.length, 0);
  assert.equal((await enquiry(submit(lead))).status, 201);
  const retry = await enquiry(submit(lead, { accept: 'text/html' }));
  assert.equal(retry.status, 303);
  assert.equal(retry.headers.get('location'), site + '/thank-you');
  assert.equal(calls[0].submission_hash, calls[1].submission_hash);
  assert.equal(calls[0].service_required, 'Month-end close & reporting · Plan: Growth · Support: Fortnightly or payroll (up to 5)');
  assert.equal(calls[0].privacy_consent, true);
});

test('staff API verifies the authenticated profile before reading or updating leads', async t => {
  const restore = process.env.SUPABASE_PUBLISHABLE_KEY;
  process.env.SUPABASE_PUBLISHABLE_KEY = 'test-public';
  t.after(() => {
    if (restore === undefined) delete process.env.SUPABASE_PUBLISHABLE_KEY;
    else process.env.SUPABASE_PUBLISHABLE_KEY = restore;
  });
  let crm = 0;
  const id = '0de15328-ed20-47af-99c4-30228d75422c';
  t.mock.method(globalThis, 'fetch', async (url, request) => {
    assert.equal(request.headers.apikey, 'test-public');
    const isStaff = request.headers.Authorization === 'Bearer sales';
    if (url.pathname === '/auth/v1/user') return Response.json({ id });
    if (url.pathname === '/rest/v1/admin_profiles') return Response.json([{ role: isStaff ? 'SALES' : 'EDITOR', is_active: true }]);
    assert(isStaff);
    crm += 1;
    if (request.method === 'PATCH') {
      assert.equal(url.searchParams.get('id'), 'eq.' + id);
      return Response.json([{ id, ...JSON.parse(request.body) }]);
    }
    return Response.json([{ id, status: 'new' }]);
  });
  const call = (token, method = 'GET', body) => staff(new Request(site + '/api/staff-enquiries', {
    method, headers: { Authorization: 'Bearer ' + token }, body: body && JSON.stringify(body),
  }));
  assert.equal((await call('editor')).status, 401);
  assert.equal(crm, 0);
  assert.equal((await call('sales', 'PATCH', { id, status: 'unsupported' })).status, 400);
  assert.equal((await call('sales')).status, 200);
  assert.equal((await (await call('sales', 'PATCH', { id, status: 'qualified' })).json()).status, 'qualified');
  assert.equal(crm, 2);
});
