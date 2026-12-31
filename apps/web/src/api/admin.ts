import { request } from './request.ts';
import type { AdminUser, LoginInput } from './types/index.ts';

export function login(input: LoginInput): Promise<AdminUser> {
  return request<AdminUser>('/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function getMe(): Promise<AdminUser> {
  return request<AdminUser>('/admin/auth/me');
}
