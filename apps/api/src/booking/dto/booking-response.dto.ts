import { ReviewResponse } from './review-response.dto';

export interface BookingResponse {
  confirmationCode: string;
  status: string;
  cancelledAt: Date | null;
  canCancel: boolean;
  canReview: boolean;
  room: { id: string; name: string };
  from: string;
  to: string;
  nights: number;
  guests: number;
  guestName: string;
  guestEmail: string;
  createdAt: Date;
  dinners: string[];
  review: ReviewResponse | null;
}
