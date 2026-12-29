import { Migration } from '@mikro-orm/migrations';

export class Migration20261229084006 extends Migration {

  override name = 'Migration20261229084006';

  override up(): void | Promise<void> {
    this.addSql(`alter table "booking" add "cancelled_at" timestamptz null;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "booking" drop column "cancelled_at";`);
  }

}
