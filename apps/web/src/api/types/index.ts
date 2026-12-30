export type Room = {
  id: string;
  name: string;
  capacity: number;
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
};

export type CreateBookingInput = {
  roomId: string;
  from: string;
  to: string;
  guests: number;
  guestName: string;
  guestEmail: string;
};
