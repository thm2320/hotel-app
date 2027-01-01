import { Link, Table, Text } from '@chakra-ui/react';
import { Link as RouterLink, useLocation } from 'react-router';
import type { AdminBooking } from '../api/types/index.ts';
import { formatDate } from '../utils/date.ts';
import BookingStatusBadge from './BookingStatusBadge.tsx';

type AdminBookingTableProps = {
  bookings: AdminBooking[];
};

export default function AdminBookingTable({
  bookings,
}: AdminBookingTableProps) {
  const { search } = useLocation();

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
                <Text truncate>
                  <Link asChild display="inline" colorPalette="cyan">
                    <RouterLink
                      to={`/admin/bookings/${booking.id}`}
                      state={{ listUrl: `/admin${search}` }}
                    >
                      {booking.guestName}
                    </RouterLink>
                  </Link>
                </Text>
                <Text truncate fontSize="sm" color="fg.muted">
                  {booking.guestEmail}
                </Text>
              </Table.Cell>
              <Table.Cell whiteSpace="nowrap">
                {formatDate(booking.from)}
              </Table.Cell>
              <Table.Cell whiteSpace="nowrap">
                {formatDate(booking.to)}
              </Table.Cell>
              <Table.Cell>{booking.guests}</Table.Cell>
              <Table.Cell>
                <BookingStatusBadge status={booking.status} />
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
