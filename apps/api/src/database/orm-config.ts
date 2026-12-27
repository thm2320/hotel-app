import { resolve } from 'node:path';
import { defineConfig, type Options } from '@mikro-orm/postgresql';
import { Migrator } from '@mikro-orm/migrations';
import { Booking, Dinner, Room } from 'src/entities';

const migrationsDir = resolve(__dirname, '..', 'migrations');

export function createOrmConfig(clientUrl: string): Options {
  return defineConfig({
    clientUrl,
    entities: [Room, Booking, Dinner],
    extensions: [Migrator],
    migrations: {
      snapshot: false,
      path: migrationsDir,
      pathTs: migrationsDir,
      tableName: 'mikro_orm_migrations',
    },
  });
}
