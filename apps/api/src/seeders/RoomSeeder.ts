import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Room } from '../entities';

export const ROOM_NAMES = ['001', '002', '003', '004'] as const;
const ROOM_CAPACITY = 2;

export class RoomSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    for (const roomName of ROOM_NAMES) {
      const existingRoom = await em.findOne(Room, { name: roomName });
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
