import { type FilterQuery } from '@mikro-orm/core';
import { EntityManager } from '@mikro-orm/postgresql';
import { Injectable } from '@nestjs/common';
import { Review } from '../entities';
import { getNextDate, getStartOfDay } from '../utils/hotel-date';
import { GetReviewsQuery, ReviewSort } from './dto/get-reviews-query.dto';

const RATING_ORDER: Record<ReviewSort, { rating?: 'asc' | 'desc' }> = {
  [ReviewSort.Latest]: {},
  [ReviewSort.Best]: { rating: 'desc' },
  [ReviewSort.Worst]: { rating: 'asc' },
};

@Injectable()
export class AdminReviewService {
  constructor(private readonly em: EntityManager) {}

  findReviews({
    from,
    to,
    sort,
    page,
    pageSize,
  }: GetReviewsQuery): Promise<[Review[], number]> {
    const where: FilterQuery<Review> = {};
    if (from || to) {
      where.createdAt = {
        ...(from && { $gte: getStartOfDay(from) }),
        ...(to && { $lt: getStartOfDay(getNextDate(to)) }),
      };
    }
    return this.em.findAndCount(Review, where, {
      populate: ['booking.room'],
      orderBy: { ...RATING_ORDER[sort], createdAt: 'desc', id: 'asc' },
      limit: pageSize,
      offset: (page - 1) * pageSize,
    });
  }
}
