import { randomUUID } from 'node:crypto';
import { EntityManager } from '@mikro-orm/postgresql';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AdminUser } from '../entities';
import { hashPassword, verifyPassword } from '../utils/password';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AdminAuthService {
  // compared when the username is unknown, so both failures take the same time
  private readonly dummyHash = hashPassword(randomUUID());

  constructor(private readonly em: EntityManager) {}

  async verifyCredentials({
    username,
    password,
  }: LoginDto): Promise<AdminUser> {
    const admin = await this.em.findOne(AdminUser, { username });
    const passwordHash = admin?.passwordHash ?? (await this.dummyHash);
    const matches = await verifyPassword(password, passwordHash);
    if (!admin || !matches) {
      throw new UnauthorizedException('Invalid username or password');
    }
    return admin;
  }

  findAdminById(id: string): Promise<AdminUser> {
    return this.em.findOneOrFail(AdminUser, { id });
  }
}
