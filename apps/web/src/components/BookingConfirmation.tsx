import {
  Alert,
  Button,
  Clipboard,
  DataList,
  Heading,
  Stack,
  Text,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router';
import type { Booking } from '../api/types/index.ts';
import { formatDate } from '../utils/date.ts';

type BookingConfirmationProps = {
  booking: Booking;
  onReset: () => void;
};

export default function BookingConfirmation({
  booking,
  onReset,
}: BookingConfirmationProps) {
  const code = booking.confirmationCode;
  const details = [
    ['Room', booking.room.name],
    ['Check-in', formatDate(booking.from)],
    ['Check-out', formatDate(booking.to)],
    ['Nights', String(booking.nights)],
    ['Guests', String(booking.guests)],
    ['Name', booking.guestName],
    ['Email', booking.guestEmail],
  ];

  return (
    <Stack gap="6">
      <Alert.Root status="success">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Booking confirmed</Alert.Title>
        </Alert.Content>
      </Alert.Root>

      <Stack gap="2">
        <Heading size="md">Your booking code</Heading>
        <Text
          fontFamily="mono"
          fontSize="3xl"
          fontWeight="bold"
          letterSpacing="widest"
        >
          {code}
        </Text>
        <Clipboard.Root value={code}>
          <Clipboard.Trigger asChild>
            <Button variant="outline" size="sm">
              <Clipboard.Indicator />
              Copy code
            </Button>
          </Clipboard.Trigger>
        </Clipboard.Root>
        <Text color="fg.muted">
          Keep this code: you need it to view, change or cancel your booking.
          No email is sent.
        </Text>
      </Stack>

      <DataList.Root>
        {details.map(([label, value]) => (
          <DataList.Item key={label}>
            <DataList.ItemLabel>{label}</DataList.ItemLabel>
            <DataList.ItemValue>{value}</DataList.ItemValue>
          </DataList.Item>
        ))}
      </DataList.Root>

      <Stack direction={{ base: 'column', sm: 'row' }} gap="3">
        <Button asChild>
          <RouterLink to={`/bookings/${code}`}>Manage booking</RouterLink>
        </Button>
        <Button variant="ghost" onClick={onReset}>
          Make another booking
        </Button>
      </Stack>
    </Stack>
  );
}
