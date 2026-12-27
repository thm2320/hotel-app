import { Migration } from '@mikro-orm/migrations';

export class Migration20261227162115 extends Migration {

  override name = 'Migration20261227162115';

  override up(): void | Promise<void> {
    this.addSql(`create table "room" ("id" uuid not null, "name" varchar(100) not null, "capacity" smallint not null, primary key ("id"));`);

    this.addSql(`create table "booking" ("id" uuid not null, "room_id" uuid not null, "check_in" date not null, "check_out" date not null, "guests" smallint not null, "guest_name" varchar(200) not null, "guest_email" varchar(200) not null, "confirmation_code" varchar(16) not null, "status" text not null default 'active', "created_at" timestamptz not null default now(), primary key ("id"));`);
    this.addSql(`alter table "booking" add constraint "booking_confirmation_code_unique" unique ("confirmation_code");`);

    this.addSql(`create table "dinner" ("booking_id" uuid not null, "date" date not null, primary key ("booking_id", "date"));`);

    this.addSql(`alter table "booking" add constraint "booking_room_id_foreign" foreign key ("room_id") references "room" ("id");`);
    this.addSql(`alter table "booking" add constraint "booking_status_check" check ("status" in ('active', 'cancelled'));`);

    this.addSql(`alter table "dinner" add constraint "dinner_booking_id_foreign" foreign key ("booking_id") references "booking" ("id") on delete cascade;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "booking" drop constraint "booking_room_id_foreign";`);
    this.addSql(`alter table "dinner" drop constraint "dinner_booking_id_foreign";`);

    this.addSql(`drop table if exists "room" cascade;`);
    this.addSql(`drop table if exists "booking" cascade;`);
    this.addSql(`drop table if exists "dinner" cascade;`);
  }

}
