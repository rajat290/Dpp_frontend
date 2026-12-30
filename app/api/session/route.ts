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

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge,
  };
}

async function verifySession(token: string): Promise<Response> {
  return fetch(`${apiBaseUrl()}/me`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    cache: 'no-store',
    redirect: 'error',
  });
}

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ error: { code: 'INVALID_ORIGIN', message: 'Request origin could not be verified.' } }, { status: 403 });
  let body: unknown;
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: { code: 'INVALID_BODY', message: 'Email and password are required.' } }, { status: 400 });
  }
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: { code: 'INVALID_BODY', message: 'A valid JSON object is required.' } }, { status: 400 });
  }
  const input = body as { email?: unknown; password?: unknown };
  if (typeof input.email !== 'string' || typeof input.password !== 'string' || input.email.length > 254 || input.password.length > 128) {
    return NextResponse.json({ error: { code: 'INVALID_BODY', message: 'Enter a valid email and password.' } }, { status: 400 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${apiBaseUrl()}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email: input.email, password: input.password }),
      cache: 'no-store',
      redirect: 'error',
    });
  } catch {
    return NextResponse.json({ error: { code: 'API_UNAVAILABLE', message: 'The platform API is temporarily unavailable.' } }, { status: 503 });
  }
  const payload = await upstream.json().catch(() => null) as { accessToken?: unknown; expiresAt?: unknown; user?: unknown; error?: unknown } | null;
  if (!upstream.ok) return NextResponse.json(payload?.error ? { error: payload.error } : { error: { code: 'SIGN_IN_FAILED', message: 'Unable to sign in.' } }, { status: upstream.status >= 500 ? 503 : upstream.status });
  if (!payload || typeof payload.accessToken !== 'string' || typeof payload.expiresAt !== 'string') {
    return NextResponse.json({ error: { code: 'INVALID_AUTH_RESPONSE', message: 'The authentication service returned an invalid response.' } }, { status: 502 });
  }
  const maxAge = Math.floor((new Date(payload.expiresAt).getTime() - Date.now()) / 1000);
  if (!Number.isFinite(maxAge) || maxAge < 30) return NextResponse.json({ error: { code: 'SESSION_EXPIRED', message: 'The session could not be established.' } }, { status: 502 });
  const response = NextResponse.json({ authenticated: true, user: payload.user });
  response.cookies.set(COOKIE_NAME, payload.accessToken, cookieOptions(maxAge));
  return response;
}

export async function GET(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) return NextResponse.json({ authenticated: false }, { status: 401 });
  try {
    const response = await verifySession(token);
    if (response.status >= 500) return NextResponse.json({ error: { code: 'API_UNAVAILABLE', message: 'The platform API is temporarily unavailable.' } }, { status: 503 });
    if (!response.ok) {
      const expired = NextResponse.json({ authenticated: false }, { status: 401 });
      expired.cookies.set(COOKIE_NAME, '', cookieOptions(0));
      return expired;
    }
    return NextResponse.json({ authenticated: true, user: await response.json() });
  } catch {
    return NextResponse.json({ error: { code: 'API_UNAVAILABLE', message: 'The platform API is temporarily unavailable.' } }, { status: 503 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ error: { code: 'INVALID_ORIGIN', message: 'Request origin could not be verified.' } }, { status: 403 });
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (token) {
    try {
      await fetch(`${apiBaseUrl()}/auth/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
        cache: 'no-store',
        redirect: 'error',
      });
    } catch {
      // The browser cookie is still cleared if the API is temporarily unreachable.
    }
  }
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(COOKIE_NAME, '', cookieOptions(0));
  return response;
}
