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

export type AdminBooking = {
  id: string;
  confirmationCode: string;
  status: 'active' | 'cancelled';
  room: { id: string; name: string };
  from: string;
  to: string;
  guests: number;
  guestName: string;
  guestEmail: string;
};

export type AdminBookingDetail = AdminBooking & {
  cancelledAt: string | null;
  createdAt: string;
  nights: number;
  dinners: string[];
  review: Review | null;
};

export type AdminBookingList = {
  items: AdminBooking[];
  total: number;
  page: number;
  pageSize: number;
};

export type AdminBookingFilters = {
  from: string;
  to: string;
  roomId: string;
  status: string;
};

export type DinnerCount = {
  date: string;
  count: number;
};

export type DinnerTotals = {
  today: DinnerCount;
  tomorrow: DinnerCount;
};

export type AdminReview = Review & {
  id: string;
  booking: {
    id: string;
    status: 'active' | 'cancelled';
    guestName: string;
    room: { id: string; name: string };
  };
};

export type AdminReviewList = {
  items: AdminReview[];
  total: number;
  page: number;
  pageSize: number;
};

export type AdminReviewFilters = {
  from: string;
  to: string;
  sort: string;
};
