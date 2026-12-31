import { hash } from 'bcryptjs';

const BCRYPT_COST = 10;

export function hashPassword(plain: string): Promise<string> {
  return hash(plain, BCRYPT_COST);
}
