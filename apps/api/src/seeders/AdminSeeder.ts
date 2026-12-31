import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { hashPassword } from '../utils/password';
import { AdminUser } from '../entities';

// Demo credentials
const DEMO_ADMINS = [
  { username: 'admin1', password: 'admin1' },
  { username: 'admin2', password: 'admin2' },
];

export class AdminSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    for (const { username, password } of DEMO_ADMINS) {
      if (await em.findOne(AdminUser, { username })) continue;
      em.create(AdminUser, {
        username,
        passwordHash: await hashPassword(password),
      });
    }
    await em.flush();
  }
}
