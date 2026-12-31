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

export interface AdminBookingListResponse {
  items: AdminBookingResponse[];
  total: number;
  page: number;
  pageSize: number;
}
