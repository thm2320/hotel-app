import type {
  Booking,
  CreateBookingInput,
  CreateReviewInput,
  Review,
  Room,
} from './types/index.ts';

export class ApiError extends Error {
  status: number;
  messages: string[];

  constructor(status: number, messages: string[]) {
    super(messages.join(', '));
    this.status = status;
    this.messages = messages;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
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
