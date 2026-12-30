import { Migration } from '@mikro-orm/migrations';

export class Migration20261230170425 extends Migration {
  override name = 'Migration20261230170425';

  override up(): void | Promise<void> {
    this.addSql(
      `create table "review" ("id" uuid not null, "booking_id" uuid not null, "rating" smallint not null, "comment" text null, "created_at" timestamptz not null default now(), primary key ("id"));`,
    );
    this.addSql(
      `alter table "review" add constraint "review_booking_id_unique" unique ("booking_id");`,
    );

    this.addSql(
      `alter table "review" add constraint "review_booking_id_foreign" foreign key ("booking_id") references "booking" ("id") on delete cascade;`,
    );
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists "review" cascade;`);
  }
}
