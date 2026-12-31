import { Transform } from 'class-transformer';
import { IsArray, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { BookingStatus } from '../../entities';
import { getTodayDate } from '../../utils/hotel-date';
import { AdminListQuery } from './admin-list-query.dto';

export class GetBookingsQuery extends AdminListQuery {
  override from: string = getTodayDate();

  override to: string = getTodayDate();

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
}
