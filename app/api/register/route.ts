import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const COOKIE_NAME = 'dpp_session';

function apiBaseUrl(): string {
  const configured = process.env.DPP_API_URL || process.env.API_INTERNAL_URL;
  if (!configured && process.env.NODE_ENV === 'production') throw new Error('DPP_API_URL or API_INTERNAL_URL must be configured in production.');
  const value = configured || 'http://127.0.0.1:4000/api/v1';
  const url = new URL(value);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('Invalid API URL protocol.');
  return url.toString().replace(/\/$/, '');
}

function sameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  return Boolean(origin && origin === request.nextUrl.origin);
}

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ error: { code: 'INVALID_ORIGIN', message: 'Request origin could not be verified.' } }, { status: 403 });
  let body: unknown;
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: { code: 'INVALID_BODY', message: 'Name, email and password are required.' } }, { status: 400 });
  }
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: { code: 'INVALID_BODY', message: 'A valid JSON object is required.' } }, { status: 400 });
  }
  const input = body as { displayName?: unknown; email?: unknown; password?: unknown };
  if (typeof input.displayName !== 'string' || typeof input.email !== 'string' || typeof input.password !== 'string' ||
      input.displayName.length > 120 || input.email.length > 254 || input.password.length > 128) {
    return NextResponse.json({ error: { code: 'INVALID_BODY', message: 'Enter a valid name, email and password.' } }, { status: 400 });
  }
  let upstream: Response;
  try {
    upstream = await fetch(`${apiBaseUrl()}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(input),
      cache: 'no-store',
      redirect: 'error',
    });
  } catch {
    return NextResponse.json({ error: { code: 'API_UNAVAILABLE', message: 'The platform API is temporarily unavailable.' } }, { status: 503 });
  }
  const payload = await upstream.json().catch(() => null) as { verificationRequired?: unknown; email?: unknown; error?: unknown } | null;
  if (!upstream.ok) return NextResponse.json(payload?.error ? { error: payload.error } : { error: { code: 'REGISTRATION_FAILED', message: 'Unable to create the account.' } }, { status: upstream.status >= 500 ? 503 : upstream.status });
  if (!payload || payload.verificationRequired !== true) {
    return NextResponse.json({ error: { code: 'INVALID_AUTH_RESPONSE', message: 'The registration service returned an invalid response.' } }, { status: 502 });
  }
  return NextResponse.json({ registered: true, verificationRequired: true, email: typeof payload.email === 'string' ? payload.email : input.email }, { status: 201 });
}
