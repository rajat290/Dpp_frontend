export type ApiErrorBody = {
  error?: { code?: string; message?: string; requestId?: string; fields?: Record<string, unknown> };
};

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly requestId?: string;
  readonly fields?: Record<string, unknown>;

  constructor(status: number, body?: ApiErrorBody) {
    const error = body?.error;
    super(error?.message || `API request failed with status ${status}.`);
    this.name = 'ApiError';
    this.status = status;
    this.code = error?.code || 'API_ERROR';
    this.requestId = error?.requestId;
    this.fields = error?.fields;
  }
}
