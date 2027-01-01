import { DataList } from '@chakra-ui/react';
import type { AdminBooking, Booking } from '../api/types/index.ts';
import { formatDate } from '../utils/date.ts';

type BookingDetailsProps = {
  booking: Booking | AdminBooking;
};

export default function BookingDetails({ booking }: BookingDetailsProps) {
  const details = [
    ['Room', booking.room.name],
    ['Check-in', formatDate(booking.from)],
    ['Check-out', formatDate(booking.to)],
    ['Guests', String(booking.guests)],
    ['Name', booking.guestName],
    ['Email', booking.guestEmail],
  ];

  return (
    <DataList.Root>
      {details.map(([label, value]) => (
        <DataList.Item key={label}>
          <DataList.ItemLabel>{label}</DataList.ItemLabel>
          <DataList.ItemValue>{value}</DataList.ItemValue>
        </DataList.Item>
      ))}
    </DataList.Root>
  );
}
