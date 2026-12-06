import { json, publicKey, sameOrigin, supabase } from '../shared/supabase.mjs';

const staffRoles = ['SUPER_ADMIN', 'ADMIN', 'SALES'];
const statuses = ['new', 'contacted', 'qualified', 'proposal_sent', 'negotiation', 'converted', 'not_interested', 'closed'];

async function authorized(authorization) {
  if (!/^Bearer [\w.-]+$/.test(authorization || '')) return false;
  const user = await supabase('/auth/v1/user', { authorization });
  if (!user.ok) return false;
  const { id } = await user.json();
  if (!id) return false;
  const profile = await supabase('/rest/v1/admin_profiles?' + new URLSearchParams({ id: 'eq.' + id, select: 'role,is_active' }), { authorization });
  return profile.ok && (await profile.json()).some(row => row.is_active && staffRoles.includes(row.role));
}

export default async function staff(request) {
  if (!sameOrigin(request)) return json({ error: 'Invalid request origin.' }, 403);
  if (!publicKey()) return json({ error: 'Staff access is not configured.' }, 503);
  const action = new URL(request.url).searchParams.get('action');
  const authorization = request.headers.get('authorization');
  try {
    if (request.method === 'POST' && action === 'login') {
      if (Number(request.headers.get('content-length')) > 4096) return json({ error: 'Invalid sign-in details.' }, 400);
      const { email, password } = await request.json().catch(() => ({}));
      if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || password.length > 256) return json({ error: 'Invalid sign-in details.' }, 400);
      const result = await supabase('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } });
      if (!result.ok) return json({ error: 'Unable to sign in with those details.' }, 401);
      const { access_token } = await result.json();
      if (!access_token || !await authorized('Bearer ' + access_token)) return json({ error: 'This account does not have access to enquiries.' }, 403);
      return json({ access_token });
    }
    if (!await authorized(authorization)) return json({ error: 'Sign in with an authorised staff account.' }, 401);
    if (request.method === 'GET') {
      const filter = new URLSearchParams({
        archived: 'eq.false', order: 'created_at.desc', limit: '50',
        select: 'id,reference,type,status,full_name,work_email,company_name,country,service_required,estimated_workload,engagement_model,message,created_at',
      });
      const result = await supabase('/rest/v1/enquiries?' + filter, { authorization });
      return result.ok ? json({ enquiries: await result.json() }) : json({ error: 'Could not load enquiries.' }, 502);
    }
    if (request.method === 'PATCH') {
      const { id, status } = await request.json().catch(() => ({}));
      if (typeof id !== 'string' || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id) || !statuses.includes(status)) return json({ error: 'Invalid enquiry or status.' }, 400);
      const filter = new URLSearchParams({ id: 'eq.' + id, archived: 'eq.false', select: 'id,status' });
      const result = await supabase('/rest/v1/enquiries?' + filter, {
        authorization, method: 'PATCH', body: { status }, prefer: 'return=representation',
      });
      if (!result.ok) return json({ error: 'Could not update the enquiry.' }, 502);
      const [row] = await result.json();
      return row ? json(row) : json({ error: 'Enquiry was not found.' }, 404);
    }
    return json({ error: 'Method not allowed.' }, 405);
  } catch {
    return json({ error: 'Staff services are temporarily unavailable.' }, 502);
  }
}
export const config = { rateLimit: { windowLimit: 45, windowSize: 60, aggregateBy: ['ip'] } };
