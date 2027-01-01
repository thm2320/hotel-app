import { addDays, format, parseISO } from 'date-fns';

const ISO_FORMAT = 'yyyy-MM-dd';

export function getTodayIso(): string {
  return format(new Date(), ISO_FORMAT);
}

export function addDaysIso(iso: string, days: number): string {
  return format(addDays(parseISO(iso), days), ISO_FORMAT);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(
    parseISO(iso),
  );
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: HOTEL_TIMEZONE,
  }).format(parseISO(iso));
}

export function formatDateWithWeekday(iso: string): string {
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parseISO(iso));
}

// check-in to previous date of check-out (exclude check-out)
export function getDinnerDates(from: string, to: string): string[] {
  const dinnerDates: string[] = [];
  for (
    let dinnerDate = from;
    dinnerDate < to;
    dinnerDate = addDaysIso(dinnerDate, 1)
  ) {
    dinnerDates.push(dinnerDate);
  }
  return dinnerDates;
}

export const HOTEL_TIMEZONE = 'Europe/London';
export const DINNER_CUTOFF = '14:00';

export function getHotelToday(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: HOTEL_TIMEZONE,
  }).format(new Date());
}

export function getHotelTime(): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: HOTEL_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date());
}

export function isDinnerLocked(dinnerDate: string): boolean {
  const today = getHotelToday();
  return (
    dinnerDate < today ||
    (dinnerDate === today && getHotelTime() >= DINNER_CUTOFF)
  );
}
