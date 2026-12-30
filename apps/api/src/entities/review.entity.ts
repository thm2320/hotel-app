import { randomUUID } from 'node:crypto';
import { type Opt } from '@mikro-orm/core';
import {
  Entity,
  OneToOne,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { Booking } from './booking.entity';

@Entity()
export class Review {
  @PrimaryKey({ type: 'uuid' })
  id: string & Opt = randomUUID();

  @OneToOne(() => Booking, (booking) => booking.review, {
    owner: true,
    deleteRule: 'cascade',
  })
  booking!: Booking;

  @Property({ type: 'smallint' })
  rating!: number;

  @Property({ type: 'text', nullable: true })
  comment: string | null = null;

  @Property({ type: 'datetime', defaultRaw: 'now()' })
  createdAt: Date & Opt = new Date();
}
