import { isValid, parseISO } from 'date-fns';
import { IsObject, ValidateBy } from 'class-validator';
import { ISO_DATE } from '../../utils/hotel-date';

type DinnerDates = Record<string, boolean>;

function isValidDinnerDatesMap(
  dinnerDates: Record<string, unknown>,
): string | null {
  for (const [date, value] of Object.entries(dinnerDates)) {
    if (!ISO_DATE.test(date) || !isValid(parseISO(date))) {
      return `"${date}" is not a valid calendar date in format YYYY-MM-DD`;
    }
    if (typeof value !== 'boolean') {
      return `Value of "${date}" must be true or false`;
    }
  }
  return null;
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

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
  @IsObject({
    message: 'dinnerDates must be an object like { "2027-01-05": true }',
  })
  dinnerDates!: DinnerDates;
}
