import { randomUUID } from 'node:crypto';
import { type Opt } from '@mikro-orm/core';
import { Entity, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';

@Entity()
export class Room {
  @PrimaryKey({ type: 'uuid' }) 
  id: string & Opt = randomUUID();

  @Property({ type: 'string', length: 100 }) 
  name!: string;

  @Property({ type: 'smallint' }) 
  capacity!: number;
}
