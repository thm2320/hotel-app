import { IsISO8601, Matches, ValidateBy } from 'class-validator';
import { getTimeZone, getTodayDate } from '../../utils/hotel-date';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const isIsoDate = (value: unknown): value is string =>
  typeof value === 'string' && ISO_DATE.test(value);

export class GetAvailableRoomsQuery {
  @ValidateBy(
    {
      name: 'isNotInPast',
      validator: {
        validate: (value: unknown): boolean =>
          !isIsoDate(value) || value >= getTodayDate(),
      },
    },
    {
      message: () =>
        `"from" must not be before today (${getTodayDate()}, ${getTimeZone()})`,
    },
  )
  @IsISO8601(
    { strict: true },
    { message: '"from" must be a real calendar date' },
  )
  @Matches(ISO_DATE, { message: '"from" must be a date in format YYYY-MM-DD' })
  from!: string;

  @ValidateBy(
    {
      name: 'isAfterFrom',
      constraints: ['from'],
      validator: {
        validate: (value: unknown, args): boolean => {
          const from = (args?.object as GetAvailableRoomsQuery).from;
          return !isIsoDate(value) || !isIsoDate(from) || value > from;
        },
      },
    },
    { message: '"to" must be after "from"' },
  )
  @IsISO8601({ strict: true }, { message: '"to" must be a real calendar date' })
  @Matches(ISO_DATE, { message: '"to" must be a date in format YYYY-MM-DD' })
  to!: string;
}
