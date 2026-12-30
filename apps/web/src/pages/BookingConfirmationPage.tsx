import {
  Alert,
  Button,
  Clipboard,
  Heading,
  Stack,
  Text,
} from '@chakra-ui/react';
import {
  Link as RouterLink,
  Navigate,
  useLocation,
  useParams,
} from 'react-router';
import type { Booking } from '../api/types/index.ts';
import BookingDetails from '../components/BookingDetails.tsx';

export default function BookingConfirmationPage() {
  const { code: codeParam } = useParams();
  const booking = useLocation().state?.booking as Booking | undefined;

  // after a refresh the booking passed through navigation is gone
  if (!booking) {
    return <Navigate to={`/bookings/${codeParam}`} replace />;
  }

  const code = booking.confirmationCode;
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
        </Text>
      </Stack>

      <BookingDetails booking={booking} />

      <Stack direction={{ base: 'column', sm: 'row' }} gap="3">
        <Button asChild>
          <RouterLink to={`/bookings/${code}`}>Manage booking</RouterLink>
        </Button>
        <Button variant="ghost" asChild>
          <RouterLink to="/">Make another booking</RouterLink>
        </Button>
      </Stack>
    </Stack>
  );
}
