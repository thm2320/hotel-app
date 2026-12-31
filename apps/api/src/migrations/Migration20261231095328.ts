import { Migration } from '@mikro-orm/migrations';

export class Migration20261231095328 extends Migration {
  override name = 'Migration20261231095328';

  override up(): void | Promise<void> {
    this.addSql(
      `create table "admin_user" ("id" uuid not null, "username" varchar(255) not null, "password_hash" varchar(100) not null, "created_at" timestamptz not null default now(), primary key ("id"));`,
    );
    this.addSql(
      `alter table "admin_user" add constraint "admin_user_username_unique" unique ("username");`,
    );
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists "admin_user" cascade;`);
  }
}
