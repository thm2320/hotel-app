export class ApiError extends Error {
  status: number;
  messages: string[];

  constructor(status: number, messages: string[]) {
    super(messages.join(', '));
    this.status = status;
    this.messages = messages;
  }
}

export async function request<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const headers = init?.body
    ? { 'Content-Type': 'application/json' }
    : undefined;
  const response = await fetch(`/api${path}`, { ...init, headers });
  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const message = body?.message;
    const messages = Array.isArray(message)
      ? message
      : typeof message === 'string'
        ? [message]
        : [`Request failed (${response.status})`];
    throw new ApiError(response.status, messages);
  }

  return body as T;
}
