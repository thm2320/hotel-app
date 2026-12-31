import { request } from './request.ts';
import type {
  Booking,
  CreateBookingInput,
  CreateReviewInput,
  Review,
  Room,
} from './types/index.ts';

export function getRooms(): Promise<Room[]> {
  return request<Room[]>('/rooms');
}

export function getAvailableRooms(from: string, to: string): Promise<Room[]> {
  const params = new URLSearchParams({ from, to });
  return request<Room[]>(`/rooms/available?${params}`);
}

export function createBooking(input: CreateBookingInput): Promise<Booking> {
  return request<Booking>('/bookings', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function getBooking(code: string): Promise<Booking> {
  return request<Booking>(`/bookings/${encodeURIComponent(code)}`);
}

export function cancelBooking(code: string): Promise<Booking> {
  return request<Booking>(`/bookings/${encodeURIComponent(code)}/cancel`, {
    method: 'POST',
  });
}

export function updateDinners(
  code: string,
  dinnerDates: Record<string, boolean>,
): Promise<Booking> {
  return request<Booking>(`/bookings/${encodeURIComponent(code)}/dinners`, {
    method: 'PATCH',
    body: JSON.stringify({ dinnerDates }),
  });
}

export function createReview(
  code: string,
  input: CreateReviewInput,
): Promise<Review> {
  return request<Review>(`/bookings/${encodeURIComponent(code)}/review`, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}
