import { ReviewResponse } from '../../booking/dto/review-response.dto';

export interface AdminReviewResponse extends ReviewResponse {
  id: string;
  booking: {
    id: string;
    status: string;
    guestName: string;
    room: { id: string; name: string };
  };
}

export interface AdminReviewListResponse {
  items: AdminReviewResponse[];
  total: number;
  page: number;
  pageSize: number;
}
