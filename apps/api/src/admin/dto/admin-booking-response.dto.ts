import { ReviewResponse } from '../../booking/dto/review-response.dto';

export interface AdminBookingResponse {
  id: string;
  confirmationCode: string;
  status: string;
  room: { id: string; name: string };
  from: string;
  to: string;
  guests: number;
  guestName: string;
  guestEmail: string;
}

export interface AdminBookingDetailResponse extends AdminBookingResponse {
  cancelledAt: Date | null;
  createdAt: Date;
  nights: number;
  dinners: string[];
  review: ReviewResponse | null;
}

export interface AdminBookingListResponse {
  items: AdminBookingResponse[];
  total: number;
  page: number;
  pageSize: number;
}
