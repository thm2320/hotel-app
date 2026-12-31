import { ApiError, request } from './request.ts';
import type { AdminUser, LoginInput } from './types/index.ts';

export function login(input: LoginInput): Promise<AdminUser> {
  return request<AdminUser>('/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export const SESSION_ENDED_EVENT = 'admin-session-ended';

async function adminRequest<T>(path: string, init?: RequestInit): Promise<T> {
  try {
    return await request<T>(path, init);
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      window.dispatchEvent(new Event(SESSION_ENDED_EVENT));
    }
    throw err;
  }
}

export function getMe(): Promise<AdminUser> {
  return adminRequest<AdminUser>('/admin/auth/me');
}

export function logout(): Promise<void> {
  return request<void>('/admin/auth/logout', { method: 'POST' });
}
