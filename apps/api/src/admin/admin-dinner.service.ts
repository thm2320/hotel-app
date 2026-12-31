import { EntityManager } from '@mikro-orm/postgresql';
import { Injectable } from '@nestjs/common';
import { BookingStatus } from '../entities';
import { getNextDate, getTodayDate } from '../utils/hotel-date';
import {
  DinnerCount,
  DinnerCountsResponse,
} from './dto/dinner-counts-response.dto';

@Injectable()
export class AdminDinnerService {
  constructor(private readonly em: EntityManager) {}

  async countDinners(): Promise<DinnerCountsResponse> {
    const today = getTodayDate();
    const tomorrow = getNextDate(today);
    
    const rows = await this.em.execute<DinnerCount[]>(
      `select d.date, sum(b.guests)::int as count
       from dinner d
       join booking b on b.id = d.booking_id
       where b.status = ? and d.date between ? and ?
       group by d.date`,
      [BookingStatus.Active, today, tomorrow],
    );
    // no row for a date means no dinners
    const countOn = (date: string): DinnerCount => ({
      date,
      count: rows.find((r) => r.date === date)?.count ?? 0,
    });
    return { today: countOn(today), tomorrow: countOn(tomorrow) };
  }
}
