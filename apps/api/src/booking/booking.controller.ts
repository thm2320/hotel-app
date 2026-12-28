import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { differenceInCalendarDays, parseISO } from 'date-fns';
import { Booking } from '../entities';
import { BookingResponse } from './dto/booking-response.dto';
import { CreateBookingDto } from './dto/create-booking.dto';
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

  private formatBookingResponse(booking: Booking): BookingResponse {
    const {
      confirmationCode,
      status,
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
      room: { id: room.id, name: room.name },
      from: checkIn,
      to: checkOut,
      nights: differenceInCalendarDays(parseISO(checkOut), parseISO(checkIn)),
      guests,
      guestName,
      guestEmail,
      createdAt,
    };
  }
}
