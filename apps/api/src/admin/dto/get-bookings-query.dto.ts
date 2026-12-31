import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsISO8601,
  IsOptional,
  IsUUID,
  Matches,
  Max,
  Min,
  ValidateBy,
} from 'class-validator';
import { isIsoDate } from '../../common/dto/stay-dates.dto';
import { BookingStatus } from '../../entities';
import { getTodayDate, ISO_DATE } from '../../utils/hotel-date';

const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

// Not StayDatesDto: past dates and a single day are allowed here
export class GetBookingsQuery {
  @IsISO8601(
    { strict: true },
    { message: '"from" must be a real calendar date' },
  )
  @Matches(ISO_DATE, { message: '"from" must be a date in format YYYY-MM-DD' })
  from: string = getTodayDate();

  @ValidateBy(
    {
      name: 'isNotBeforeFrom',
      constraints: ['from'],
      validator: {
        validate: (value: unknown, args): boolean => {
          const from = (args?.object as GetBookingsQuery).from;
          return !isIsoDate(value) || !isIsoDate(from) || value >= from;
        },
      },
    },
    { message: '"to" must not be before "from"' },
  )
  @IsISO8601({ strict: true }, { message: '"to" must be a real calendar date' })
  @Matches(ISO_DATE, { message: '"to" must be a date in format YYYY-MM-DD' })
  to: string = getTodayDate();

  // roomIds=a,b or roomIds=a&roomIds=b
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.split(',').filter(Boolean) : value,
  )
  @IsOptional()
  @IsArray()
  @IsUUID(undefined, { each: true })
  roomIds?: string[];

  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;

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
