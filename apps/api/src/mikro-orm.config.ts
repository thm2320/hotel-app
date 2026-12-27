import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createOrmConfig } from './database/orm-config';

if (!process.env.DATABASE_URL) {
  const envFile = [resolve(__dirname, '../.env')].find((file) =>
    existsSync(file),
  );
  if (envFile) process.loadEnvFile(envFile);
}

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error(
    'DATABASE_URL is not set in .env',
  );
}

export default createOrmConfig(url);
