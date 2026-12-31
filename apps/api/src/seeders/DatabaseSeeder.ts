import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { AdminSeeder } from './AdminSeeder';
import { BookingSeeder } from './BookingSeeder';
import { RoomSeeder } from './RoomSeeder';

// Order matters: bookings need the rooms.
export class DatabaseSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    return this.call(em, [RoomSeeder, BookingSeeder, AdminSeeder]);
  }
}
