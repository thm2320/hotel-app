export const DEFAULT_HOTEL_TIMEZONE = 'Europe/London';

export function getTimeZone(): string {
  return process.env.HOTEL_TIMEZONE || DEFAULT_HOTEL_TIMEZONE;
}

/*
Solve timezone problem
Avoid wrong calculation when searching room during midnight London summer vs UTC time
*/
export function getTodayDate(): string {
  const today = new Date();
  const formattedDate = new Intl.DateTimeFormat('en-GB', {
    timeZone: getTimeZone(),
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(today);
  return formattedDate.replaceAll('/', '-');
}
