import type { Booking, CreateBookingInput, Room } from './types/index.ts';

export const MAX_GUESTS = 2;

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = init?.body ? { 'Content-Type': 'application/json' } : undefined;
  const response = await fetch(`/api${path}`, { ...init, headers });
  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const message = body?.message;
    throw new Error(
      Array.isArray(message)
        ? message.join(', ')
        : (message ?? `Request failed (${response.status})`),
    );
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
