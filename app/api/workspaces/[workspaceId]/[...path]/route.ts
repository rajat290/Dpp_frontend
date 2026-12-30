import { NextRequest, NextResponse } from 'next/server';
import { apiRequest, apiResponse } from '@/lib/api/server';
import { ApiError } from '@/lib/api/errors';

type Context = { params: Promise<{ workspaceId: string; path: string[] }> };

async function handle(request: NextRequest, context: Context) {
  const { workspaceId, path } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(workspaceId) || !path.length || path.some((part, index) => !(part === 'qr.svg' && index === 2) && !/^[a-z0-9-]+$/i.test(part))) {
    return NextResponse.json({ error: { code: 'INVALID_PATH', message: 'The requested resource path is invalid.' } }, { status: 400 });
  }
  if (request.method !== 'GET') {
    const origin = request.headers.get('origin');
    if (!origin || origin !== new URL(request.url).origin) {
      return NextResponse.json({ error: { code: 'ORIGIN_MISMATCH', message: 'The request origin could not be verified.' } }, { status: 403 });
    }
  }
  try {
    const contentType = request.headers.get('content-type') ?? '';
    const apiPath = `/workspaces/${workspaceId}/${path.join('/')}${request.nextUrl.search}`;
    if (request.method === 'GET' && ((path.length === 3 && path[0] === 'documents' && path[2] === 'download') || (path.length === 3 && path[0] === 'identifiers' && path[2] === 'qr.svg'))) {
      const upstream = await apiResponse(apiPath, { method: 'GET' });
      if (!upstream.ok) {
        const payload = await upstream.json().catch(() => ({}));
        return NextResponse.json(payload, { status: upstream.status });
      }
      const headers = new Headers();
      for (const key of ['content-type','content-length','content-disposition','x-content-type-options']) {
        const value = upstream.headers.get(key);
        if (value) headers.set(key, value);
      }
      headers.set('Cache-Control', 'private, no-store');
      return new NextResponse(upstream.body, { status: upstream.status, headers });
    }
    const body = request.method === 'GET' ? undefined : contentType.includes('multipart/form-data')
      ? await request.formData()
      : await request.json().catch(() => null);
    const result = await apiRequest<unknown>(apiPath, {
      method: request.method,
      ...(body === undefined ? {} : { body: body instanceof FormData ? body : JSON.stringify(body) }),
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
