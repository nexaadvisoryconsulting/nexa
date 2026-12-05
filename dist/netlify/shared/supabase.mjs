export const projectUrl = process.env.SUPABASE_URL || 'https://hkxlhstxsmzwspgjyome.supabase.co';
export const publicKey = () => process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;

export const secretKey = () => process.env.SUPABASE_SECRET_KEY;

export function supabase(path, { method = 'GET', body, authorization, prefer, server = false } = {}) {
  const headers = { apikey: server ? secretKey() : publicKey(), Accept: 'application/json' };
  if (authorization) headers.Authorization = authorization;
  if (body) headers['Content-Type'] = 'application/json';
  if (prefer) headers.Prefer = prefer;
  return fetch(new URL(path, projectUrl), {
    method, headers, body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(6000),
  });
}

export function json(body, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
}

export function sameOrigin(request) {
  const origin = request.headers.get('origin');
  return !origin || origin === new URL(request.url).origin;
}
