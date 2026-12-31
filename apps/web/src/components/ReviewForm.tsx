import { useState, type SubmitEvent } from 'react';
import {
  Alert,
  Button,
  chakra,
  Field,
  RatingGroup,
  Stack,
  Text,
  Textarea,
} from '@chakra-ui/react';
import { createReview } from '../api/booking.ts';
import { ApiError } from '../api/request.ts';
import type { Booking } from '../api/types/index.ts';

const MAX_RATING = 5;
const MAX_COMMENT_LENGTH = 1000;

type ReviewFormProps = {
  booking: Booking;
  onChange: (booking: Booking) => void;
  onConflict: (messages: string[]) => void;
};

export default function ReviewForm({
  booking,
  onChange,
  onConflict,
}: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    setErrorMessages([]);
    setIsSubmitting(true);
    try {
      const review = await createReview(booking.confirmationCode, {
        rating,
        comment: comment.trim() || undefined,
      });
      onChange({ ...booking, review, canReview: false });
    } catch (err) {
      // already reviewed (e.g. in another tab): the page reloads the booking
      if (err instanceof ApiError && err.status === 409) {
        onConflict(err.messages);
        return;
      }
      setErrorMessages(
        err instanceof ApiError
          ? err.messages
          : ['Something went wrong, please try again'],
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <chakra.form noValidate onSubmit={handleSubmit}>
      <Stack gap="4" alignItems="flex-start">
        <Text color="fg.muted">How was your stay?</Text>

        {errorMessages.length > 0 && (
          <Alert.Root status="error">
            <Alert.Indicator />
            <Alert.Content>
              {errorMessages.map((message) => (
                <Alert.Title key={message}>{message}</Alert.Title>
              ))}
            </Alert.Content>
          </Alert.Root>
        )}

        <Field.Root>
          <Field.Label>Rating</Field.Label>
          <RatingGroup.Root
            count={MAX_RATING}
            value={rating}
            onValueChange={(details) => setRating(details.value)}
            disabled={isSubmitting}
            size="lg"
            colorPalette="orange"
          >
            <RatingGroup.HiddenInput />
            <RatingGroup.Control />
          </RatingGroup.Root>
        </Field.Root>

        <Field.Root maxW="lg">
          <Field.Label>
            Comment <Field.RequiredIndicator fallback="(optional)" />
          </Field.Label>
          <Textarea
            maxLength={MAX_COMMENT_LENGTH}
            rows={4}
            placeholder="Tell us about your stay"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            disabled={isSubmitting}
          />
          <Field.HelperText w="full" textAlign="end">
            {comment.length}/{MAX_COMMENT_LENGTH}
          </Field.HelperText>
        </Field.Root>

        <Button type="submit" loading={isSubmitting} disabled={rating === 0}>
          Submit review
        </Button>
      </Stack>
    </chakra.form>
  );
}
