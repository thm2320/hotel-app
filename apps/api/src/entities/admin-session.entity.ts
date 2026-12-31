import {
  Entity,
  Index,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';

// Defines the table only: connect-pg-simple reads and writes the rows
@Entity()
export class AdminSession {
  @PrimaryKey({ type: 'string' })
  sid!: string;

  @Property({ type: 'json' })
  sess!: object;

  @Index()
  @Property({ type: 'datetime' })
  expire!: Date;
}
