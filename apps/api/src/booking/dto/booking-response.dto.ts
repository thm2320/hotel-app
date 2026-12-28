export interface BookingResponse {
  confirmationCode: string;
  status: string;
  room: { id: string; name: string };
  from: string;
  to: string;
  nights: number;
  guests: number;
  guestName: string;
  guestEmail: string;
  createdAt: Date;
}
