import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { Review } from '../entities';
import { AdminReviewService } from './admin-review.service';
import { AdminGuard } from './admin.guard';
import {
  AdminReviewListResponse,
  AdminReviewResponse,
} from './dto/admin-review-response.dto';
import { GetReviewsQuery } from './dto/get-reviews-query.dto';

@Controller('admin/reviews')
@UseGuards(AdminGuard)
export class AdminReviewController {
  constructor(private readonly adminReviewService: AdminReviewService) {}

  @Get()
  async findAll(
    @Query() query: GetReviewsQuery,
  ): Promise<AdminReviewListResponse> {
    const [reviews, total] = await this.adminReviewService.findReviews(query);
    return {
      items: reviews.map((r) => this.formatReview(r)),
      total,
      page: query.page,
      pageSize: query.pageSize,
    };
  }

  private formatReview(review: Review): AdminReviewResponse {
    const { id, rating, comment, createdAt, booking } = review;
    return {
      id,
      rating,
      comment,
      createdAt,
      booking: {
        id: booking.id,
        status: booking.status,
        guestName: booking.guestName,
        room: { id: booking.room.id, name: booking.room.name },
      },
    };
  }
}
