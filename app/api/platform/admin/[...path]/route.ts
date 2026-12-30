import { NextRequest, NextResponse } from 'next/server';
import { apiRequest, apiResponse } from '@/lib/api/server';
import { ApiError } from '@/lib/api/errors';

type Context = { params: Promise<{ path: string[] }> };

async function handle(request: NextRequest, context: Context) {
  const { path } = await context.params;
  if (!path.length || path.some((part) => !/^[a-z0-9.-]+$/i.test(part))) {
    return NextResponse.json({ error: { code: 'INVALID_PATH', message: 'The requested resource path is invalid.' } }, { status: 400 });
  }
  if (request.method !== 'GET') {
    const origin = request.headers.get('origin');
    if (!origin || origin !== new URL(request.url).origin) {
      return NextResponse.json({ error: { code: 'ORIGIN_MISMATCH', message: 'The request origin could not be verified.' } }, { status: 403 });
    }
  }
  const apiPath = '/platform/admin/' + path.join('/') + request.nextUrl.search;
  try {
    if (request.method === 'GET' && path.join('/') === 'reports/export.csv') {
      const upstream = await apiResponse(apiPath, { method: 'GET' });
      if (!upstream.ok) {
        const payload = await upstream.json().catch(() => ({}));
        return NextResponse.json(payload, { status: upstream.status });
      }
      const headers = new Headers();
      for (const key of ['content-type', 'content-disposition', 'content-length']) {
        const value = upstream.headers.get(key);
        if (value) headers.set(key, value);
      }
      headers.set('Cache-Control', 'private, no-store');
      return new NextResponse(upstream.body, { status: upstream.status, headers });
    }
    const body = request.method === 'GET' ? undefined : await request.json().catch(() => null);
    const result = await apiRequest<unknown>(apiPath, {
      method: request.method,
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json({ error: { code: error.code, message: error.message, requestId: error.requestId, fields: error.fields } }, { status: error.status });
    }
    return NextResponse.json({ error: { code: 'API_UNAVAILABLE', message: 'The platform API is temporarily unavailable.' } }, { status: 503 });
  }
}

export const GET = handle;
export const POST = handle;
export const PATCH = handle;
export const DELETE = handle;
