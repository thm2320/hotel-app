import { useCallback, useState } from 'react';
import {
  Alert,
  Button,
  Card,
  Heading,
  HStack,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react';
import { Link as RouterLink, useParams } from 'react-router';
import { cancelBooking, getBooking } from '../api/booking.ts';
import { ApiError } from '../api/request.ts';
import BookingStatusBadge from '../components/BookingStatusBadge.tsx';
import BookingDetails from '../components/BookingDetails.tsx';
import CancelBookingDialog from '../components/CancelBookingDialog.tsx';
import DinnerList from '../components/DinnerList.tsx';
import FindBookingForm from '../components/FindBookingForm.tsx';
import ReviewForm from '../components/ReviewForm.tsx';
import ReviewSummary from '../components/ReviewSummary.tsx';
import { useFetch } from '../hooks/useFetch.ts';
import { formatDate } from '../utils/date.ts';

export default function ManageBookingPage() {
  const { code = '' } = useParams();

  const fetchBooking = useCallback(() => getBooking(code), [code]);
  const {
    data: booking,
    setData: setBooking,
    error,
    isLoading,
  } = useFetch(fetchBooking);
  const [conflictMessages, setConflictMessages] = useState<string[]>([]);
  const notFound = error instanceof ApiError && error.status === 404;

  async function handleReviewConflict(messages: string[]) {
    setConflictMessages(messages);
    try {
      setBooking(await getBooking(code));
    } catch {
      // keep the form and the message if the reload fails
    }
  }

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
        <FindBookingForm />
        <Button variant="outline" asChild>
          <RouterLink to="/">Back to search</RouterLink>
        </Button>
      </Stack>
    );
  }

  if (error || !booking) {
    return (
      <Alert.Root status="error">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>{error?.message ?? 'Something went wrong'}</Alert.Title>
        </Alert.Content>
      </Alert.Root>
    );
  }

  return (
    <Stack gap="6">
      <HStack gap="3">
        <Heading>Booking {booking.confirmationCode}</Heading>
        <BookingStatusBadge status={booking.status} />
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

      <Card.Root>
        <Card.Header>
          <Card.Title>Booking details</Card.Title>
        </Card.Header>
        <Card.Body>
          <BookingDetails booking={booking} />
        </Card.Body>
      </Card.Root>

      {(booking.review || booking.canReview || booking.status === 'active') && (
        <Card.Root>
          <Card.Body>
            <Heading size="md" mb="3">
              Your review
            </Heading>
            {conflictMessages.length > 0 && (
              <Alert.Root status="error" mb="4">
                <Alert.Indicator />
                <Alert.Content>
                  {conflictMessages.map((message) => (
                    <Alert.Title key={message}>{message}</Alert.Title>
                  ))}
                </Alert.Content>
              </Alert.Root>
            )}
            {booking.review ? (
              <ReviewSummary review={booking.review} />
            ) : booking.canReview ? (
              <ReviewForm
                booking={booking}
                onChange={setBooking}
                onConflict={handleReviewConflict}
              />
            ) : (
              <Text color="fg.muted">
                You can leave a review from your check-out date (
                {formatDate(booking.to)})
              </Text>
            )}
          </Card.Body>
        </Card.Root>
      )}

      {booking.status === 'active' && (
        <Card.Root>
          <Card.Body>
            <DinnerList booking={booking} onChange={setBooking} />
          </Card.Body>
        </Card.Root>
      )}

      {booking.canCancel && (
        <Card.Root>
          <Card.Body>
            <CancelBookingDialog
              code={booking.confirmationCode}
              description="This frees the room and removes your dinners. You can't undo this."
              onConfirm={async () =>
                setBooking(await cancelBooking(booking.confirmationCode))
              }
            />
          </Card.Body>
        </Card.Root>
      )}
    </Stack>
  );
}
