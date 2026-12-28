export const DEFAULT_HOTEL_TIMEZONE = 'Europe/London';

export function getTimeZone(): string {
  return process.env.HOTEL_TIMEZONE || DEFAULT_HOTEL_TIMEZONE;
}

/*
Solve timezone problem
Avoid wrong calculation when searching room during midnight London summer vs UTC time
*/
export function getTodayDate(): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: getTimeZone(),
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const get = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((part) => part.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}
