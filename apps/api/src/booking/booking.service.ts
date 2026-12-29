import { randomInt } from 'node:crypto';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { LockMode } from '@mikro-orm/core';
import { EntityManager } from '@mikro-orm/postgresql';
import { Booking, BookingStatus, Room } from '../entities';
import { getTodayDate } from '../utils/hotel-date';
import { CreateBookingDto } from './dto/create-booking.dto';

// Crockford base32: no I, L, O, U
const CROCKFORD_BASE32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

@Injectable()
export class BookingService {
  constructor(private readonly em: EntityManager) {}

  async createBooking(dto: CreateBookingDto): Promise<Booking> {
    return await this.em.transactional(async (em) => {
      const room = await em.findOne(Room, dto.roomId, {
        lockMode: LockMode.PESSIMISTIC_WRITE,
      });
      if (!room) {
        throw new NotFoundException('Room does not exist');
      }
      if (dto.guests > room.capacity) {
        throw new BadRequestException(
          'Number of guests exceeded the capacity of the room',
        );
      }
      const overlapBooking = await em.findOne(Booking, {
        room,
        status: BookingStatus.Active,
        checkIn: { $lt: dto.to },
        checkOut: { $gt: dto.from },
      });
      if (overlapBooking) {
        throw new ConflictException('Room no longer available for these dates');
      }
      // uncomment to test creating same booking at the same time
      // await new Promise((resolve) => setTimeout(resolve, 5000));
      const booking = em.create(Booking, {
        room,
        checkIn: dto.from,
        checkOut: dto.to,
        guests: dto.guests,
        guestName: dto.guestName,
        guestEmail: dto.guestEmail,
        confirmationCode: this.generateConfirmationCode(),
      });
      await em.flush();
      return booking;
    });
  }

  async findBookingByCode(code: string): Promise<Booking> {
    const confirmationCode = this.normalizeCode(code);
    const booking = await this.em.findOne(
      Booking,
      { confirmationCode },
      { populate: ['room'] },
    );
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    return booking;
  }

  async cancelBookingByCode(code: string): Promise<Booking> {
    const booking = await this.findBookingByCode(code);
    if (booking.status !== BookingStatus.Cancelled) {
      if (booking.checkIn <= getTodayDate()) {
        throw new ConflictException(
          `Booking can only be cancelled before the check-in date (${booking.checkIn})`,
        );
      }
      booking.status = BookingStatus.Cancelled;
      booking.cancelledAt = new Date();
      await this.em.flush();
    }
    return booking;
  }

  private normalizeCode(code: string): string {
    return code.trim().toUpperCase();
  }

  private generateConfirmationCode(): string {
    let code = '';
    for (let i = 0; i < 10; i++) {
      code += CROCKFORD_BASE32[randomInt(32)];
    }
    return code;
  }
}
