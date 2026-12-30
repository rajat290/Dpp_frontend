import { NextRequest, NextResponse } from 'next/server';
import { apiRequest } from '@/lib/api/server';
import { ApiError } from '@/lib/api/errors';

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: { code: 'ORIGIN_MISMATCH', message: 'The request origin could not be verified.' } }, { status: 403 });
  }
  try {
    const body = await request.json();
    const result = await apiRequest<{ workspaceId: string }>('/workspaces', { method: 'POST', body: JSON.stringify(body) });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json({ error: { code: error.code, message: error.message, fields: error.fields } }, { status: error.status });
    }
    return NextResponse.json({ error: { code: 'API_UNAVAILABLE', message: 'The platform API is temporarily unavailable.' } }, { status: 503 });
  }
}
