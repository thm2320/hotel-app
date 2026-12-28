import { IsDateString, ValidateBy } from 'class-validator';

export class GetAvailableRoomsQuery {
  @ValidateBy(
    {
      name: 'isNotInPast',
      validator: {
        validate: (value: unknown): boolean =>
          typeof value !== 'string' ||
          value >= new Date().toISOString().slice(0, 10),
      },
    },
    { message: '"from" must not be before today' },
  )
  @IsDateString(
    {},
    { message: '"from" must be a valid date in format YYYY-MM-DD' },
  )
  from!: string;

  @ValidateBy(
    {
      name: 'isNotBefore',
      constraints: ['from'],
      validator: {
        validate: (value: unknown, args): boolean => {
          const from = (args?.object as GetAvailableRoomsQuery).from;
          return typeof value !== 'string' || typeof from !== 'string'
            ? true
            : value >= from;
        },
      },
    },
    { message: '"to" must not be earlier than "from"' },
  )
  @IsDateString(
    {},
    { message: '"to" must be a valid date in format YYYY-MM-DD' },
  )
  to!: string;
}
