import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Booking, BookingStatus, Dinner, Room } from '../entities';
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
}

/*
001: coming 15 days by Alice, next 15 days by Bob
002: coming 20 days by Candy
003: no bookings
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
];

export class BookingSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    for (const booking of SAMPLE_BOOKINGS) {
      const existing = await em.findOne(Booking, {
        confirmationCode: booking.confirmationCode,
      });
      if (existing) continue;
      em.create(Booking, {
        room: await em.findOneOrFail(Room, { name: booking.room }),
        checkIn: dayFromToday(booking.checkIn),
        checkOut: dayFromToday(booking.checkOut),
        guests: booking.guests,
        guestName: booking.guestName,
        guestEmail: `${booking.guestName.toLowerCase()}@example.com`,
        confirmationCode: booking.confirmationCode,
        status: booking.status ?? BookingStatus.Active,
      });
    }
    await em.flush();
  }
}
