import { Card, HStack, Stack, Text } from '@chakra-ui/react';
import type { AdminReview } from '../api/types/index.ts';
import BookingStatusBadge from './BookingStatusBadge.tsx';
import ReviewSummary from './ReviewSummary.tsx';

type AdminReviewCardsProps = {
  reviews: AdminReview[];
};

export default function AdminReviewCards({ reviews }: AdminReviewCardsProps) {
  return (
    <Stack gap="4">
      {reviews.map((review) => (
        <Card.Root key={review.id}>
          <Card.Body gap="3">
            <HStack gap="3" wrap="wrap">
              <Text fontWeight="bold" overflowWrap="anywhere">
                {review.booking.guestName}
              </Text>
              <Text color="fg.muted">Room {review.booking.room.name}</Text>
              {review.booking.status === 'cancelled' && (
                <BookingStatusBadge status={review.booking.status} />
              )}
            </HStack>
            <ReviewSummary review={review} />
          </Card.Body>
        </Card.Root>
      ))}
    </Stack>
  );
}
