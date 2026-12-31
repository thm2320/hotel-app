import { tz } from '@date-fns/tz';
import { addDays, format, parseISO } from 'date-fns';

// Date as YYYY-MM-DD (format only, not a check that it is a real date)
export const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export const DEFAULT_HOTEL_TIMEZONE = 'Europe/London';

export function getTimeZone(): string {
  return process.env.HOTEL_TIMEZONE || DEFAULT_HOTEL_TIMEZONE;
}

/*
Solve timezone problem
Avoid wrong calculation when searching room during midnight London summer vs UTC time
*/
export function getTodayDate(): string {
  return format(new Date(), 'yyyy-MM-dd', { in: tz(getTimeZone()) });
}

export function getHotelTime(): string {
  return format(new Date(), 'HH:mm', { in: tz(getTimeZone()) });
}

// Calendar day after a YYYY-MM-DD date
export function getNextDate(date: string): string {
  return format(addDays(parseISO(date), 1), 'yyyy-MM-dd');
}

export function getStartOfDay(date: string): Date {
  const isoDate = parseISO(date, { in: tz(getTimeZone()) });
  return new Date(Number(isoDate));
}
