import { Type } from 'class-transformer';
import {
  IsInt,
  IsISO8601,
  IsOptional,
  Matches,
  Max,
  Min,
  ValidateBy,
} from 'class-validator';
import { isIsoDate } from '../../common/dto/stay-dates.dto';
import { ISO_DATE } from '../../utils/hotel-date';

const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

// Not StayDatesDto: past dates and a single day are allowed here
export class AdminListQuery {
  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: '"from" must be a real calendar date' },
  )
  @Matches(ISO_DATE, { message: '"from" must be a date in format YYYY-MM-DD' })
  from?: string;

  @IsOptional()
  @ValidateBy(
    {
      name: 'isNotBeforeFrom',
      constraints: ['from'],
      validator: {
        validate: (value: unknown, args): boolean => {
          const from = (args?.object as AdminListQuery).from;
          return !isIsoDate(value) || !isIsoDate(from) || value >= from;
        },
      },
    },
    { message: '"to" must not be before "from"' },
  )
  @IsISO8601({ strict: true }, { message: '"to" must be a real calendar date' })
  @Matches(ISO_DATE, { message: '"to" must be a date in format YYYY-MM-DD' })
  to?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_PAGE_SIZE)
  pageSize: number = DEFAULT_PAGE_SIZE;
}
