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
