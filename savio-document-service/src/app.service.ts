import { Inject, Injectable } from '@nestjs/common';
import { sql } from 'drizzle-orm';
import { DB, type Database } from './db/db.module';

@Injectable()
export class AppService {
  constructor(@Inject(DB) private readonly db: Database) {}

  async getHealth() {
    const result = await this.db.execute<{ now: string }>(
      sql`select now() as now`,
    );

    return { status: 'ok', databaseTime: result.rows[0].now };
  }
}
