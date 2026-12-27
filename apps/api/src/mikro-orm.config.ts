import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createOrmConfig } from './database/orm-config';

const apiEnv = resolve(__dirname, '../.env');

if (!process.env.DATABASE_URL && existsSync(apiEnv)) {
  process.loadEnvFile(apiEnv);
}

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error('DATABASE_URL is not set apps/api/.env');
}

export default createOrmConfig(url);
