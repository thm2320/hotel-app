import { type FilterQuery } from '@mikro-orm/core';
import { EntityManager } from '@mikro-orm/postgresql';
import { Injectable, NotFoundException } from '@nestjs/common';
import { BookingService } from '../booking/booking.service';
import { Booking, BookingStatus } from '../entities';
import { GetBookingsQuery } from './dto/get-bookings-query.dto';

@Injectable()
export class AdminBookingService {
  constructor(
    private readonly em: EntityManager,
    private readonly bookingService: BookingService,
  ) {}

  findBookings({
    from,
    to,
    roomIds,
    status,
    page,
    pageSize,
  }: GetBookingsQuery): Promise<[Booking[], number]> {
    const where: FilterQuery<Booking> = {
      checkIn: { $lte: to },
      checkOut: { $gte: from },
    };
    if (roomIds?.length) {
      where.room = { $in: roomIds };
    }
    if (status) {
      where.status = status;
    }
    return this.em.findAndCount(Booking, where, {
      populate: ['room'],
      orderBy: { checkIn: 'asc', room: { name: 'asc' }, id: 'asc' },
      limit: pageSize,
      offset: (page - 1) * pageSize,
    });
  }

  async findBookingById(id: string): Promise<Booking> {
    const booking = await this.em.findOne(
      Booking,
      { id },
      { populate: ['room', 'dinners', 'review'] },
    );
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    return booking;
  }

  async cancelBookingById(id: string): Promise<Booking> {
    const booking = await this.findBookingById(id);
    if (booking.status !== BookingStatus.Cancelled) {
      await this.bookingService.cancelBooking(booking);
    }
    return booking;
  }
}
