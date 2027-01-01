import { ApiError, request } from './request.ts';
import type {
  AdminBookingDetail,
  AdminBookingFilters,
  AdminBookingList,
  AdminReviewFilters,
  AdminReviewList,
  AdminUser,
  DinnerTotals,
  LoginInput,
} from './types/index.ts';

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

export function getAdminBookings(
  { from, to, roomId, status }: AdminBookingFilters,
  page: number,
): Promise<AdminBookingList> {
  const params = new URLSearchParams({
    from,
    to,
    page: String(page),
    pageSize: '20',
  });
  if (roomId) params.set('roomIds', roomId);
  if (status !== 'all') params.set('status', status);
  return adminRequest<AdminBookingList>(`/admin/bookings?${params}`);
}

export function getAdminBooking(id: string): Promise<AdminBookingDetail> {
  return adminRequest<AdminBookingDetail>(
    `/admin/bookings/${encodeURIComponent(id)}`,
  );
}

export function cancelAdminBooking(id: string): Promise<AdminBookingDetail> {
  return adminRequest<AdminBookingDetail>(
    `/admin/bookings/${encodeURIComponent(id)}/cancel`,
    { method: 'POST' },
  );
}

export function getDinnerTotals(): Promise<DinnerTotals> {
  return adminRequest<DinnerTotals>('/admin/dinners/total');
}

export function getAdminReviews(
  { from, to, sort }: AdminReviewFilters,
  page: number,
): Promise<AdminReviewList> {
  const params = new URLSearchParams({
    sort,
    page: String(page),
    pageSize: '20',
  });
  if (from) params.set('from', from);
  if (to) params.set('to', to);
  return adminRequest<AdminReviewList>(`/admin/reviews?${params}`);
}
