import 'server-only';
import { cookies } from 'next/headers';
import { ApiError, type ApiErrorBody } from './errors';

const SESSION_COOKIE = 'dpp_session';

let stagingSessionCache: { token: string; expiresAt: number } | null = null;

async function getAccessToken(): Promise<string | null> {
  const cookieToken = (await cookies()).get(SESSION_COOKIE)?.value;
  if (cookieToken) return cookieToken;
  if (process.env.APP_ENV !== 'staging') return null;

  if (stagingSessionCache && stagingSessionCache.expiresAt > Date.now() + 60_000) {
    return stagingSessionCache.token;
  }

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl()}/auth/staging-demo-session`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      redirect: 'error',
    });
  } catch {
    throw new ApiError(503, { error: { code: 'API_UNAVAILABLE', message: 'The platform API is temporarily unavailable.' } });
  }
  const payload = await response.json().catch(() => null) as { accessToken?: unknown; expiresAt?: unknown } | null;
  if (!response.ok || !payload || typeof payload.accessToken !== 'string' || typeof payload.expiresAt !== 'string') {
    throw new ApiError(response.status || 503, payload as ApiErrorBody | undefined);
  }
  const expiresAt = new Date(payload.expiresAt).getTime();
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
    throw new ApiError(503, { error: { code: 'STAGING_SESSION_INVALID', message: 'Staging workspace access could not be established.' } });
  }
  stagingSessionCache = { token: payload.accessToken, expiresAt };
  return payload.accessToken;
}

function apiBaseUrl(): string {
  const configured = process.env.DPP_API_URL || process.env.API_INTERNAL_URL;
  if (!configured && process.env.NODE_ENV === 'production') {
    throw new Error('DPP_API_URL or API_INTERNAL_URL must be configured in production.');
  }
  const value = configured || 'http://127.0.0.1:4000/api/v1';
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error('DPP_API_URL must be an absolute HTTP(S) URL.');
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('DPP_API_URL must use HTTP or HTTPS.');
  }
  return url.toString().replace(/\/$/, '');
}

function safePath(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\')) {
    throw new Error('API paths must be absolute paths within the API.');
  }
  const segments = path.split('/').filter(Boolean);
  if (segments.some((part) => part === '.' || part === '..')) {
    throw new Error('API path contains an invalid segment.');
  }
  return path;
}


export async function apiResponse(path: string, init: RequestInit = {}): Promise<Response> {
  const token = await getAccessToken();
  const headers = new Headers(init.headers);
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (init.body && !headers.has('Content-Type') && typeof init.body === 'string') headers.set('Content-Type', 'application/json');
  try {
    return await fetch(`${apiBaseUrl()}${safePath(path)}`, { ...init, headers, cache: 'no-store', redirect: 'error' });
  } catch {
    throw new ApiError(503, { error: { code: 'API_UNAVAILABLE', message: 'The platform API is temporarily unavailable.' } });
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await getAccessToken();

  const headers = new Headers(init.headers);
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (init.body && !headers.has('Content-Type') && typeof init.body === 'string') {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl()}${safePath(path)}`, {
      ...init,
      headers,
      cache: 'no-store',
      redirect: 'error',
    });
  } catch {
    throw new ApiError(503, { error: { code: 'API_UNAVAILABLE', message: 'The platform API is temporarily unavailable.' } });
  }

  const raw = await response.text();
  let payload: unknown = null;
  if (raw) {
    try { payload = JSON.parse(raw); } catch { payload = null; }
  }
  if (!response.ok) throw new ApiError(response.status, payload as ApiErrorBody | undefined);
  return payload as T;
}

export type SessionUser = {
  id: string;
  email: string;
  displayName: string | null;
  platformRole: 'user' | 'super_admin' | 'operations_admin';
};

export type WorkspaceSummary = {
  id: string;
  status: string;
  legalName: string;
  displayName: string;
  countryCode?: string | null;
  industry?: string | null;
  role: string;
};

export type SessionContext = {
  user: SessionUser;
  workspaces: WorkspaceSummary[];
};

export async function getSessionContext(): Promise<SessionContext | null> {
  try {
    const [user, workspaceResponse] = await Promise.all([
      apiRequest<SessionUser>('/me'),
      apiRequest<{ items: WorkspaceSummary[]; nextCursor: string | null }>('/workspaces'),
    ]);
    return { user, workspaces: workspaceResponse.items };
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
}
