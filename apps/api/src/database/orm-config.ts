import { resolve } from 'node:path';
import { defineConfig, type Options } from '@mikro-orm/postgresql';
import { Migrator } from '@mikro-orm/migrations';
import { SeedManager } from '@mikro-orm/seeder';
import {
  AdminSession,
  AdminUser,
  Booking,
  Dinner,
  Review,
  Room,
} from '../entities';

const migrationsDir = resolve(__dirname, '..', 'migrations');
const seedersDir = resolve(__dirname, '..', 'seeders');

export function createOrmConfig(clientUrl: string): Options {
  return defineConfig({
    clientUrl,
    entities: [Room, Booking, Dinner, Review, AdminUser, AdminSession],
    extensions: [Migrator, SeedManager],
    migrations: {
      snapshot: false,
      path: migrationsDir,
      pathTs: migrationsDir,
      tableName: 'mikro_orm_migrations',
    },
    seeder: {
      path: seedersDir,
      pathTs: seedersDir,
      defaultSeeder: 'DatabaseSeeder',
      glob: '!(*.d).{js,ts}',
      emit: 'ts',
      fileName: (className: string) => className,
    },
  });
}
