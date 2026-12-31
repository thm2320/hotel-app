import { randomInt } from 'node:crypto';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { LockMode } from '@mikro-orm/core';
import { format, parseISO, subDays } from 'date-fns';
import { EntityManager } from '@mikro-orm/postgresql';
import { Booking, BookingStatus, Dinner, Review, Room } from '../entities';
import { getHotelTime, getTimeZone, getTodayDate } from '../utils/hotel-date';
import { CreateBookingDto } from './dto/create-booking.dto';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateDinnersDto } from './dto/update-dinners.dto';

// Crockford base32: no I, L, O, U
const CROCKFORD_BASE32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

// Hotel time: dinner for a night can be changed until this time on that day
const DINNER_CUTOFF = '14:00';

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
      { populate: ['room', 'dinners', 'review'] },
    );
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    return booking;
  }

  // an active booking can be cancelled only before its check-in day (hotel time)
  canCancel(booking: Booking): boolean {
    return (
      booking.status === BookingStatus.Active &&
      booking.checkIn > getTodayDate()
    );
  }

  // an active, not yet reviewed booking can be reviewed from its check-out day (hotel time)
  canReview(booking: Booking): boolean {
    return (
      booking.status === BookingStatus.Active &&
      booking.checkOut <= getTodayDate() &&
      !booking.review
    );
  }

  async createReviewByCode(
    code: string,
    dto: CreateReviewDto,
  ): Promise<Review> {
    const booking = await this.findBookingByCode(code);
    if (booking.status === BookingStatus.Cancelled) {
      throw new ConflictException('A cancelled booking cannot be reviewed');
    }
    if (booking.checkOut > getTodayDate()) {
      throw new ConflictException(
        `Reviews open on the check-out date (${booking.checkOut})`,
      );
    }
    if (booking.review) {
      throw new ConflictException('This booking has already been reviewed');
    }
    const review = this.em.create(Review, {
      booking,
      rating: dto.rating,
      comment: dto.comment || null,
    });
    await this.em.flush();
    return review;
  }

  async cancelBookingByCode(code: string): Promise<Booking> {
    const booking = await this.findBookingByCode(code);
    if (booking.status !== BookingStatus.Cancelled) {
      if (!this.canCancel(booking)) {
        throw new ConflictException(
          `Booking can only be cancelled before the check-in date (${booking.checkIn})`,
        );
      }
      await this.cancelBooking(booking);
    }
    return booking;
  }

  // no date rule here: guests are checked above, admins can cancel at any time
  // dinners must be populated
  async cancelBooking(booking: Booking): Promise<void> {
    booking.status = BookingStatus.Cancelled;
    booking.cancelledAt = new Date();
    booking.dinners.removeAll();
    await this.em.flush();
  }

  async updateDinnersByCode(
    code: string,
    dinnerDates: UpdateDinnersDto['dinnerDates'],
  ): Promise<Booking> {
    const booking = await this.findBookingByCode(code);
    if (booking.status === BookingStatus.Cancelled) {
      throw new ConflictException(
        'Dinners cannot be changed on a cancelled booking',
      );
    }

    // dates must be within the booking days (check-out day is excluded)
    const problem = this.getDinnerDatesProblem(dinnerDates, booking);
    if (problem) {
      throw new BadRequestException(problem);
    }

    // If some dates are before cutoff time
    const today = getTodayDate();
    const nowTime = getHotelTime();
    if (
      Object.keys(dinnerDates).some((date) =>
        this.isDinnerBeforeCutoff(date, today, nowTime),
      )
    ) {
      throw new ConflictException(
        `Dinner before cutoff cannot be updated. (cutoff ${DINNER_CUTOFF} on the day, ${getTimeZone()})`,
      );
    }

    const toAddDinners: string[] = [];
    const toRemoveDinners: string[] = [];
    Object.entries(dinnerDates).forEach(([date, isHavingDinner]) => {
      if (isHavingDinner) {
        toAddDinners.push(date);
      } else {
        toRemoveDinners.push(date);
      }
    });
    for (const dinnerDate of toAddDinners) {
      await this.em.upsert(Dinner, {
        date: dinnerDate,
        booking,
      });
    }
    if (toRemoveDinners.length) {
      await this.em.nativeDelete(Dinner, {
        booking,
        date: { $in: toRemoveDinners },
      });
    }

    // reload the collection
    await this.em.populate(booking, ['dinners'], { refresh: true });
    return booking;
  }

  // Returns a message for the first date outside the stay, or null if all are fine
  private getDinnerDatesProblem(
    dinnerDates: UpdateDinnersDto['dinnerDates'],
    booking: { checkIn: string; checkOut: string },
  ): string | null {
    const lastDinnerNight = format(
      subDays(parseISO(booking.checkOut), 1),
      'yyyy-MM-dd',
    );
    for (const d of Object.keys(dinnerDates)) {
      if (d < booking.checkIn || d >= booking.checkOut) {
        return `Only dinners between from ${booking.checkIn} (check-in day) to ${lastDinnerNight} (the day before check-out) can be updated`;
      }
    }
    return null;
  }

  private isDinnerBeforeCutoff(
    date: string,
    today: string,
    nowTime: string,
  ): boolean {
    return date < today || (date === today && nowTime >= DINNER_CUTOFF);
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
