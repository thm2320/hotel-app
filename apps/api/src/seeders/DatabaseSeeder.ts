import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Room } from '../entities';

export const ROOM_NAMES = ['001', '002', '003'] as const;
const ROOM_CAPACITY = 2;

export class DatabaseSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    console.log('seeding')
    for (const roomName of ROOM_NAMES) {
      const existingRoom = await em.findOne(Room, { name: roomName });
      console.log(existingRoom)
      if (!existingRoom) {
        em.create(Room, {
          name: roomName,
          capacity: ROOM_CAPACITY,
        });
      }
    }
    await em.flush();
  }
}
