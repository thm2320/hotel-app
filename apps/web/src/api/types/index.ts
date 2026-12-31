export type Room = {
  id: string;
  name: string;
  capacity: number;
};

export type Review = {
  rating: number;
  comment: string | null;
  createdAt: string;
};

export type Booking = {
  confirmationCode: string;
  status: 'active' | 'cancelled';
  cancelledAt: string | null;
  canCancel: boolean;
  room: { id: string; name: string };
  from: string;
  to: string;
  nights: number;
  guests: number;
  guestName: string;
  guestEmail: string;
  createdAt: string;
  dinners: string[];
  canReview: boolean;
  review: Review | null;
};

export type CreateBookingInput = {
  roomId: string;
  from: string;
  to: string;
  guests: number;
  guestName: string;
  guestEmail: string;
};

export type CreateReviewInput = {
  rating: number;
  comment?: string;
};

export type AdminUser = {
  id: string;
  username: string;
};

export type LoginInput = {
  username: string;
  password: string;
};
