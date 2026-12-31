import { Badge, Table, Text } from '@chakra-ui/react';
import type { AdminBooking } from '../api/types/index.ts';
import { formatDate, getHotelToday } from '../utils/date.ts';

type AdminBookingTableProps = {
  bookings: AdminBooking[];
};

export default function AdminBookingTable({
  bookings,
}: AdminBookingTableProps) {
  const today = getHotelToday();

  function renderDate(booking: AdminBooking, date: string) {
    return (
      <>
        {formatDate(date)}
        {booking.status === 'active' && date === today && (
          <Badge ml="2" colorPalette="cyan">
            Today
          </Badge>
        )}
      </>
    );
  }

  return (
    <Table.ScrollArea borderWidth="1px" rounded="md">
      <Table.Root>
        <Table.Header>
          <Table.Row bg="colorPalette.subtle">
            <Table.ColumnHeader>Room</Table.ColumnHeader>
            <Table.ColumnHeader>Guest</Table.ColumnHeader>
            <Table.ColumnHeader>Check-in</Table.ColumnHeader>
            <Table.ColumnHeader>Check-out</Table.ColumnHeader>
            <Table.ColumnHeader>Guests</Table.ColumnHeader>
            <Table.ColumnHeader>Status</Table.ColumnHeader>
            <Table.ColumnHeader>Code</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {bookings.map((booking) => (
            <Table.Row key={booking.id}>
              <Table.Cell>{booking.room.name}</Table.Cell>
              <Table.Cell maxW="64">
                <Text truncate>{booking.guestName}</Text>
                <Text truncate fontSize="sm" color="fg.muted">
                  {booking.guestEmail}
                </Text>
              </Table.Cell>
              <Table.Cell whiteSpace="nowrap">
                {renderDate(booking, booking.from)}
              </Table.Cell>
              <Table.Cell whiteSpace="nowrap">
                {renderDate(booking, booking.to)}
              </Table.Cell>
              <Table.Cell>{booking.guests}</Table.Cell>
              <Table.Cell>
                <Badge
                  colorPalette={booking.status === 'active' ? 'green' : 'gray'}
                >
                  {booking.status}
                </Badge>
              </Table.Cell>
              <Table.Cell fontFamily="mono">
                {booking.confirmationCode}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  );
}
