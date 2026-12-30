import { randomUUID } from 'node:crypto';
import { Collection, type Opt } from '@mikro-orm/core';
import {
  Check,
  Entity,
  Enum,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { Dinner } from './dinner.entity';
import { Review } from './review.entity';
import { Room } from './room.entity';

export enum BookingStatus {
  Active = 'active',
  Cancelled = 'cancelled',
}

@Entity()
// No double booking: two active bookings for one room may not overlap.
@Check({
  name: 'booking_no_overlap',
  expression: `exclude using gist (room_id with =, daterange(check_in, check_out, '[)') with &&) where (status = 'active')`,
})
export class Booking {
  @PrimaryKey({ type: 'uuid' })
  id: string & Opt = randomUUID();

  @ManyToOne(() => Room)
  room!: Room;

  @Property({ type: 'date' })
  checkIn!: string;

  @Property({ type: 'date' })
  checkOut!: string;

  @Property({ type: 'smallint' })
  guests!: number;

  @Property({ type: 'string', length: 200 })
  guestName!: string;

  @Property({ type: 'string', length: 200 })
  guestEmail!: string;

  @Property({ type: 'string', length: 16, unique: true })
  confirmationCode!: string;

  @Enum({ items: () => BookingStatus, default: BookingStatus.Active })
  status: BookingStatus & Opt = BookingStatus.Active;

  @Property({ type: 'datetime', nullable: true })
  cancelledAt: (Date & Opt) | null = null;

  @Property({ type: 'datetime', defaultRaw: 'now()' })
  createdAt: Date & Opt = new Date();

  @OneToMany(() => Dinner, (dinner) => dinner.booking, { orphanRemoval: true })
  dinners = new Collection<Dinner>(this);

  @OneToOne(() => Review, (review) => review.booking, { nullable: true })
  review?: Review | null;
}
