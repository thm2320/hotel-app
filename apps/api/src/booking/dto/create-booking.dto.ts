import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { StayDatesDto } from '../../common/dto/stay-dates.dto';

export const MAX_GUESTS = 2;

const trim = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' ? value.trim() : value;

export class CreateBookingDto extends StayDatesDto {
  @IsUUID()
  roomId!: string;

  @IsInt()
  @Min(1)
  @Max(MAX_GUESTS)
  guests!: number;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  guestName!: string;

  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsEmail()
  @MaxLength(200)
  guestEmail!: string;
}
