import { format, parseISO } from 'date-fns';
import { IsObject, ValidateBy } from 'class-validator';
import { ISO_DATE } from '../../utils/hotel-date';

type DinnerDates = Record<string, boolean>;

function isValidDinnerDatesMap(
  dinnerDates: Record<string, unknown>,
): string | null {
  for (const [date, value] of Object.entries(dinnerDates)) {
    if (!ISO_DATE.test(date) || format(parseISO(date), 'yyyy-MM-dd') !== date) {
      return `"${date}" is not a date in format YYYY-MM-DD`;
    }
    if (typeof value !== 'boolean') {
      return `Value of "${date}" must be true or false`;
    }
  }
  return null;
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

export class UpdateDinnersDto {
  @ValidateBy(
    {
      name: 'isValidDinnerDates',
      validator: {
        validate: (value: unknown): boolean =>
          !isObject(value) || isValidDinnerDatesMap(value) === null,
      },
    },
    {
      message: (args) =>
        `dinnerDates: ${isValidDinnerDatesMap(args?.value as Record<string, unknown>)}`,
    },
  )
  @IsObject()
  dinnerDates!: DinnerDates;
}
