import { Migration } from '@mikro-orm/migrations';

export class Migration20261231104709 extends Migration {
  override name = 'Migration20261231104709';

  override up(): void | Promise<void> {
    this.addSql(
      `create table "admin_session" ("sid" varchar(255) not null, "sess" jsonb not null, "expire" timestamptz not null, primary key ("sid"));`,
    );
    this.addSql(
      `create index "admin_session_expire_index" on "admin_session" ("expire");`,
    );
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists "admin_session" cascade;`);
  }
}
