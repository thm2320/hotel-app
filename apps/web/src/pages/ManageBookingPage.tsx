import { useEffect, useState } from 'react';
import {
  Alert,
  Badge,
  Button,
  Heading,
  HStack,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react';
import { Link as RouterLink, useParams } from 'react-router';
import { ApiError, getBooking } from '../api/booking.ts';
import type { Booking } from '../api/types/index.ts';
import BookingDetails from '../components/BookingDetails.tsx';
import { formatDate } from '../utils/date.ts';

export default function ManageBookingPage() {
  const { code = '' } = useParams();

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [notFound, setNotFound] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>();

  useEffect(() => {
    let ignore = false;
    const fetchData = async () => {
      setErrorMessage(undefined);
      setNotFound(false);
      setBooking(null);
      setIsLoading(true);

      try {
        const response = await getBooking(code);
        if (!ignore) {
          setBooking(response);
          setIsLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          if (err instanceof ApiError && err.status === 404) {
            setNotFound(true);
          } else {
            setErrorMessage(
              err instanceof Error ? err.message : 'Something went wrong',
            );
          }
          setIsLoading(false);
        }
      }
    };
    fetchData();
    return () => {
      ignore = true;
    };
  }, [code]);

  if (isLoading) {
    return (
      <Stack gap="4">
        <Skeleton height="10" width="xs" />
        <Skeleton height="40" />
      </Stack>
    );
  }

  if (notFound) {
    return (
      <Stack gap="4" alignItems="flex-start">
        <Heading>Booking not found</Heading>
        <Text color="fg.muted">
          Check the code and try again. We could not find a booking with code{' '}
          {code}.
        </Text>
        <Button variant="ghost" asChild>
          <RouterLink to="/">Back to search</RouterLink>
        </Button>
      </Stack>
    );
  }

  if (errorMessage || !booking) {
    return (
      <Alert.Root status="error">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>{errorMessage ?? 'Something went wrong'}</Alert.Title>
        </Alert.Content>
      </Alert.Root>
    );
  }

  return (
    <Stack gap="6">
      <HStack gap="3">
        <Heading>Booking {booking.confirmationCode}</Heading>
        <Badge colorPalette={booking.status === 'active' ? 'green' : 'gray'}>
          {booking.status === 'active' ? 'Active' : 'Cancelled'}
        </Badge>
      </HStack>

      {booking.status === 'cancelled' && booking.cancelledAt && (
        <Alert.Root status="info">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>
              Cancelled on {formatDate(booking.cancelledAt)}
            </Alert.Title>
          </Alert.Content>
        </Alert.Root>
      )}

      <BookingDetails booking={booking} />
    </Stack>
  );
}
