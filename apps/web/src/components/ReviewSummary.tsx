import { RatingGroup, HStack, Stack, Text } from '@chakra-ui/react';
import type { Review } from '../api/types/index.ts';
import { formatDateTime } from '../utils/date.ts';

const MAX_RATING = 5;

type ReviewSummaryProps = {
  review: Review;
};

export default function ReviewSummary({ review }: ReviewSummaryProps) {
  return (
    <Stack gap="3" alignItems="flex-start">
      <HStack gap="3">
        <RatingGroup.Root
          count={MAX_RATING}
          value={review.rating}
          readOnly
          size="lg"
          colorPalette="orange"
        >
          <RatingGroup.HiddenInput />
          <RatingGroup.Control />
        </RatingGroup.Root>
        <Text>
          {review.rating} out of {MAX_RATING}
        </Text>
      </HStack>
      {review.comment && (
        <Text whiteSpace="pre-wrap" overflowWrap="anywhere">
          {review.comment}
        </Text>
      )}
      <Text color="fg.muted" fontSize="sm">
        Reviewed on {formatDateTime(review.createdAt)}
      </Text>
    </Stack>
  );
}
