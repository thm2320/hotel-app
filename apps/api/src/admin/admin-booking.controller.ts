import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { differenceInCalendarDays, parseISO } from 'date-fns';
import { Booking } from '../entities';
import { AdminBookingService } from './admin-booking.service';
import { AdminGuard } from './admin.guard';
import {
  AdminBookingDetailResponse,
  AdminBookingListResponse,
  AdminBookingResponse,
} from './dto/admin-booking-response.dto';
import { GetBookingsQuery } from './dto/get-bookings-query.dto';

@Controller('admin/bookings')
@UseGuards(AdminGuard)
export class AdminBookingController {
  constructor(private readonly adminBookingService: AdminBookingService) {}

  @Get()
  async findAll(
    @Query() query: GetBookingsQuery,
  ): Promise<AdminBookingListResponse> {
    const [bookings, total] =
      await this.adminBookingService.findBookings(query);
    return {
      items: bookings.map((b) => this.formatBooking(b)),
      total,
      page: query.page,
      pageSize: query.pageSize,
    };
  }

  @Get(':id')
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<AdminBookingDetailResponse> {
    const booking = await this.adminBookingService.findBookingById(id);
    return this.formatBookingDetail(booking);
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.OK)
  async cancel(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<AdminBookingDetailResponse> {
    const booking = await this.adminBookingService.cancelBookingById(id);
    return this.formatBookingDetail(booking);
  }

  private formatBooking(booking: Booking): AdminBookingResponse {
    return {
      id: booking.id,
      confirmationCode: booking.confirmationCode,
      status: booking.status,
      room: { id: booking.room.id, name: booking.room.name },
      from: booking.checkIn,
      to: booking.checkOut,
      guests: booking.guests,
      guestName: booking.guestName,
      guestEmail: booking.guestEmail,
    };
  }

  private formatBookingDetail(booking: Booking): AdminBookingDetailResponse {
    const { checkIn, checkOut, review } = booking;
    return {
      ...this.formatBooking(booking),
      cancelledAt: booking.cancelledAt,
      createdAt: booking.createdAt,
      nights: differenceInCalendarDays(parseISO(checkOut), parseISO(checkIn)),
      dinners: booking.dinners
        .getItems()
        .map((d) => d.date)
        .sort(),
      review: review
        ? {
            rating: review.rating,
            comment: review.comment,
            createdAt: review.createdAt,
          }
        : null,
    };
  }
}
