import { IsEnum } from 'class-validator';
import { AdminListQuery } from './admin-list-query.dto';

export enum ReviewSort {
  Latest = 'latest',
  Best = 'best',
  Worst = 'worst',
}

export class GetReviewsQuery extends AdminListQuery {
  @IsEnum(ReviewSort)
  sort: ReviewSort = ReviewSort.Latest;
}
