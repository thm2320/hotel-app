import { useCallback } from 'react';
import {
  Alert,
  Button,
  Card,
  Heading,
  HStack,
  List,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react';
import { Link as RouterLink, useLocation, useParams } from 'react-router';
import { cancelAdminBooking, getAdminBooking } from '../api/admin.ts';
import { ApiError } from '../api/request.ts';
import CancelBookingDialog from '../components/CancelBookingDialog.tsx';
import BookingDetails from '../components/BookingDetails.tsx';
import BookingStatusBadge from '../components/BookingStatusBadge.tsx';
import ReviewSummary from '../components/ReviewSummary.tsx';
import { useFetch } from '../hooks/useFetch.ts';
import type { AdminBookingDetail } from '../api/types/index.ts';
import {
  formatDate,
  formatDateTime,
  formatDateWithWeekday,
  getHotelToday,
} from '../utils/date.ts';

function getCancelWarning({ from, to }: AdminBookingDetail) {
  const today = getHotelToday();
  if (today > to) return `This stay ended on ${formatDate(to)}.`;
  if (today >= from) return `This stay started on ${formatDate(from)}.`;
  return undefined;
}

export default function AdminBookingPage() {
  const { id = '' } = useParams();
  const listUrl =
    (useLocation().state?.listUrl as string | undefined) ?? '/admin';

  const fetchBooking = useCallback(() => getAdminBooking(id), [id]);
  const {
    data: booking,
    setData: setBooking,
    error,
    isLoading,
    refetch,
  } = useFetch(fetchBooking);

  // the API answers 400 when the id in the URL is not a uuid
  const notFound =
    error instanceof ApiError && (error.status === 404 || error.status === 400);

  const backLink = (
    <Button variant="outline" asChild alignSelf="flex-start">
      <RouterLink to={listUrl}>Back to Overview</RouterLink>
    </Button>
  );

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
        <Text color="fg.muted">We could not find this booking.</Text>
        {backLink}
      </Stack>
    );
  }

  if (error || !booking) {
    return (
      <Stack gap="4" alignItems="flex-start">
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>
              {error?.message ?? 'Something went wrong'}
            </Alert.Title>
          </Alert.Content>
        </Alert.Root>
        <Button onClick={refetch}>Try again</Button>
        {backLink}
      </Stack>
    );
  }

  return (
    <Stack gap="6">
      {backLink}

      <Stack gap="1">
        <HStack gap="3">
          <Heading>Booking {booking.confirmationCode}</Heading>
          <BookingStatusBadge status={booking.status} />
        </HStack>
        <Text color="fg.muted">
          Booked on {formatDateTime(booking.createdAt)}
        </Text>
      </Stack>

      {booking.status === 'cancelled' && booking.cancelledAt && (
        <Alert.Root status="info">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>
              Cancelled on {formatDateTime(booking.cancelledAt)}
            </Alert.Title>
          </Alert.Content>
        </Alert.Root>
      )}

      <Card.Root>
        <Card.Header>
          <Card.Title>Booking details</Card.Title>
        </Card.Header>
        <Card.Body>
          <BookingDetails booking={booking} />
        </Card.Body>
      </Card.Root>

      {booking.status === 'active' && (
        <Card.Root>
          <Card.Header>
            <Card.Title>Dinners</Card.Title>
          </Card.Header>
          <Card.Body>
            {booking.dinners.length > 0 ? (
              <Stack gap="2">
                <Text>
                  Dinner on {booking.dinners.length} of {booking.nights} nights
                </Text>
                <List.Root ps="5">
                  {booking.dinners.map((date) => (
                    <List.Item key={date}>
                      {formatDateWithWeekday(date)}
                    </List.Item>
                  ))}
                </List.Root>
              </Stack>
            ) : (
              <Text color="fg.muted">No dinners booked</Text>
            )}
          </Card.Body>
        </Card.Root>
      )}

      <Card.Root>
        <Card.Header>
          <Card.Title>Review</Card.Title>
        </Card.Header>
        <Card.Body>
          {booking.review ? (
            <ReviewSummary review={booking.review} />
          ) : (
            <Text color="fg.muted">No review</Text>
          )}
        </Card.Body>
      </Card.Root>

      {booking.status === 'active' && (
        <Card.Root>
          <Card.Body>
            <CancelBookingDialog
              code={booking.confirmationCode}
              description="This frees the room and removes the guest's dinners. You can't undo this."
              warning={getCancelWarning(booking)}
              onConfirm={async () =>
                setBooking(await cancelAdminBooking(booking.id))
              }
            />
          </Card.Body>
        </Card.Root>
      )}
    </Stack>
  );
}
