import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { differenceInCalendarDays, parseISO } from 'date-fns';
import { Booking } from '../entities';
import { BookingResponse } from './dto/booking-response.dto';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateDinnersDto } from './dto/update-dinners.dto';
import { BookingService } from './booking.service';

@Controller('bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  async create(@Body() dto: CreateBookingDto): Promise<BookingResponse> {
    const booking = await this.bookingService.createBooking(dto);
    return this.formatBookingResponse(booking);
  }

  @Get(':code')
  async findByCode(@Param('code') code: string): Promise<BookingResponse> {
    const booking = await this.bookingService.findBookingByCode(code);
    return this.formatBookingResponse(booking);
  }

  @Post(':code/cancel')
  @HttpCode(HttpStatus.OK)
  async cancel(@Param('code') code: string): Promise<BookingResponse> {
    const booking = await this.bookingService.cancelBookingByCode(code);
    return this.formatBookingResponse(booking);
  }

  @Patch(':code/dinners')
  async updateDinners(
    @Param('code') code: string,
    @Body() dto: UpdateDinnersDto,
  ): Promise<BookingResponse> {
    const booking = await this.bookingService.updateDinnersByCode(
      code,
      dto.dinnerDates,
    );
    return this.formatBookingResponse(booking);
  }

  private formatBookingResponse(booking: Booking): BookingResponse {
    const {
      confirmationCode,
      status,
      cancelledAt,
      room,
      checkIn,
      checkOut,
      guests,
      guestName,
      guestEmail,
      createdAt,
    } = booking;
    return {
      confirmationCode,
      status,
      cancelledAt,
      canCancel: this.bookingService.canCancel(booking),
      room: { id: room.id, name: room.name },
      from: checkIn,
      to: checkOut,
      nights: differenceInCalendarDays(parseISO(checkOut), parseISO(checkIn)),
      guests,
      guestName,
      guestEmail,
      createdAt,
      dinners: booking.dinners
        .getItems()
        .map((d) => d.date)
        .sort(),
    };
  }
}
