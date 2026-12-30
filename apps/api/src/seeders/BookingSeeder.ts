import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Booking, BookingStatus, Review, Room } from '../entities';
import { ROOM_NAMES } from './RoomSeeder';

const DAY_MS = 86_400_000;

function dayFromToday(days: number): string {
  return new Date(Date.now() + days * DAY_MS).toISOString().slice(0, 10);
}

interface SampleBooking {
  confirmationCode: string;
  room: (typeof ROOM_NAMES)[number];
  checkIn: number;
  checkOut: number;
  guests: number;
  guestName: string;
  status?: BookingStatus;
  dinnerDays?: number[];
  review?: { rating: number; comment: string };
}

/*
001: coming 15 days by Alice, next 15 days by Bob
002: coming 20 days by Candy
003: stayed 3 days by Dave (checks out today, can be reviewed), stayed 4 days by Erin (reviewed)
*/
const SAMPLE_BOOKINGS: SampleBooking[] = [
  {
    room: '001',
    checkIn: 1,
    checkOut: 15,
    guests: 2,
    guestName: 'Alice',
    confirmationCode: 'CODE0001',
  },
  {
    room: '001',
    checkIn: 15,
    checkOut: 30,
    guests: 1,
    guestName: 'Bob',
    confirmationCode: 'CODE0002',
  },
  {
    room: '002',
    checkIn: 1,
    checkOut: 20,
    guests: 2,
    guestName: 'Candy',
    confirmationCode: 'CODE0003',
  },
  {
    room: '003',
    checkIn: -3,
    checkOut: 0,
    guests: 1,
    guestName: 'Dave',
    confirmationCode: 'CODE0004',
  },
  {
    room: '003',
    checkIn: -10,
    checkOut: -6,
    guests: 2,
    guestName: 'Erin',
    confirmationCode: 'CODE0005',
    review: { rating: 4, comment: 'Quiet room and friendly staff.' },
  },
];

export class BookingSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    for (const booking of SAMPLE_BOOKINGS) {
      const existing = await em.findOne(Booking, {
        confirmationCode: booking.confirmationCode,
      });
      if (existing) continue;
      const created = em.create(Booking, {
        room: await em.findOneOrFail(Room, { name: booking.room }),
        checkIn: dayFromToday(booking.checkIn),
        checkOut: dayFromToday(booking.checkOut),
        guests: booking.guests,
        guestName: booking.guestName,
        guestEmail: `${booking.guestName.toLowerCase()}@example.com`,
        confirmationCode: booking.confirmationCode,
        status: booking.status ?? BookingStatus.Active,
      });
      if (booking.review) {
        em.create(Review, { booking: created, ...booking.review });
      }
    }
    await em.flush();
  }
}
