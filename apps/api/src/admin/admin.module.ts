import {
  type MiddlewareConsumer,
  Module,
  type NestModule,
  type OnApplicationShutdown,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import connectPgSimple from 'connect-pg-simple';
import session from 'express-session';
import { AdminAuthController } from './admin-auth.controller';
import { AdminAuthService } from './admin-auth.service';
import { AdminBookingController } from './admin-booking.controller';
import { AdminBookingService } from './admin-booking.service';
import { AdminDinnerController } from './admin-dinner.controller';
import { AdminDinnerService } from './admin-dinner.service';
import { AdminReviewController } from './admin-review.controller';
import { AdminReviewService } from './admin-review.service';
import { BookingModule } from '../booking/booking.module';
import { SESSION_COOKIE } from './admin-session';

const SESSION_MAX_AGE_MS = 8 * 60 * 60 * 1000;

@Module({
  imports: [BookingModule],
  controllers: [
    AdminAuthController,
    AdminBookingController,
    AdminDinnerController,
    AdminReviewController,
  ],
  providers: [
    AdminAuthService,
    AdminBookingService,
    AdminDinnerService,
    AdminReviewService,
  ],
})
export class AdminModule implements NestModule, OnApplicationShutdown {
  private readonly sessionSecret: string;
  private readonly sessionStore: connectPgSimple.PGStore;

  constructor(config: ConfigService) {
    const secret = config.get<string>('SESSION_SECRET');
    if (!secret) {
      throw new Error('SESSION_SECRET is not set (apps/api/.env)');
    }
    this.sessionSecret = secret;
    const PgStore = connectPgSimple(session);
    this.sessionStore = new PgStore({
      conString: config.getOrThrow<string>('DATABASE_URL'),
      tableName: 'admin_session',
    });
  }

  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(
        session({
          name: SESSION_COOKIE,
          secret: this.sessionSecret,
          store: this.sessionStore,
          resave: false,
          saveUninitialized: false,
          rolling: true,
          cookie: {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            maxAge: SESSION_MAX_AGE_MS,
          },
        }),
      )
      .forRoutes('admin/*path');
  }

  onApplicationShutdown() {
    return this.sessionStore.close();
  }
}
