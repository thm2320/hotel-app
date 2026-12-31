import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AdminBookingService } from './admin-booking.service';
import { AdminGuard } from './admin.guard';
import { AdminBookingListResponse } from './dto/admin-booking-response.dto';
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
      items: bookings.map((b) => ({
        id: b.id,
        confirmationCode: b.confirmationCode,
        status: b.status,
        room: { id: b.room.id, name: b.room.name },
        from: b.checkIn,
        to: b.checkOut,
        guests: b.guests,
        guestName: b.guestName,
        guestEmail: b.guestEmail,
      })),
      total,
      page: query.page,
      pageSize: query.pageSize,
    };
  }
}
