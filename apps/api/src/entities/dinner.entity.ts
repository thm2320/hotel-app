import { PrimaryKeyProp } from '@mikro-orm/core';
import { Entity, Index, ManyToOne, PrimaryKey } from '@mikro-orm/decorators/legacy';
import { Booking } from './booking.entity';

@Entity()
export class Dinner {
  @ManyToOne(() => Booking, { primary: true, deleteRule: 'cascade' }) 
  booking!: Booking;

  @PrimaryKey({ type: 'date' }) 
  date!: string;

  [PrimaryKeyProp]?: ['booking', 'date'];
}
