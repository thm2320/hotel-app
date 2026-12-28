import { tz } from '@date-fns/tz';
import { format } from 'date-fns';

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
