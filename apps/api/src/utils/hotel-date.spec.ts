
import {
  getHotelTime,
  getNextDate,
  getStartOfDay,
  getTodayDate,
} from './hotel-date';

describe('hotel-date', () => {
  beforeEach(() => {
    process.env.HOTEL_TIMEZONE = 'Europe/London';
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('uses the London date and time in summer, one hour ahead of UTC', () => {
    jest.setSystemTime(new Date('2026-07-01T23:30:00Z'));

    expect(getTodayDate()).toBe('2026-07-02');
    expect(getHotelTime()).toBe('00:30');
  });

  it('uses the London date and time in winter, same as UTC', () => {
    jest.setSystemTime(new Date('2027-01-01T23:30:00Z'));

    expect(getTodayDate()).toBe('2027-01-01');
    expect(getHotelTime()).toBe('23:30');
  });

  it('returns the next date across a year end', () => {
    expect(getNextDate('2026-12-31')).toBe('2027-01-01');
  });

  it('starts a summer day at 23:00 UTC the day before', () => {
    expect(getStartOfDay('2026-07-02').toISOString()).toBe(
      '2026-07-01T23:00:00.000Z',
    );
  });
});
