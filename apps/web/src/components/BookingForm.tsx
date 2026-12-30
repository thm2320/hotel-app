import { useState, type SubmitEvent } from 'react';
import {
  Alert,
  Button,
  Card,
  chakra,
  Field,
  Input,
  NativeSelect,
  Stack,
  Text,
} from '@chakra-ui/react';
import { ApiError, createBooking } from '../api/booking.ts';
import type { Booking, Room } from '../api/types/index.ts';
import { formatDate } from '../utils/date.ts';

type BookingFormProps = {
  room: Room;
  from: string;
  to: string;
  onBooked: (booking: Booking) => void;
  onConflict: () => void;
  onBack: () => void;
};

const GUESTS_OPTIONS = [1, 2];

export default function BookingForm({
  room,
  from,
  to,
  onBooked,
  onConflict,
  onBack,
}: BookingFormProps) {
  const [guests, setGuests] = useState(1);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [otherErrors, setOtherErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    const errors: Record<string, string> = {};
    if (!guestName.trim()) {
      errors.guestName = 'Enter your name';
    }
    if (!guestEmail.includes('@')) {
      errors.guestEmail = 'Enter a valid email';
    }
    setFieldErrors(errors);
    setOtherErrors([]);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const booking = await createBooking({
        roomId: room.id,
        from,
        to,
        guests,
        guestName: guestName.trim(),
        guestEmail: guestEmail.trim(),
      });
      onBooked(booking);
    } catch (err) {
      setSubmitting(false);
      if (err instanceof ApiError && err.status === 409) {
        onConflict();
      } else if (err instanceof ApiError && err.status === 400) {
        setOtherErrors(err.messages);
      } else {
        setOtherErrors(['Something went wrong, please try again']);
      }
    }
  }

  return (
    <Card.Root>
      <chakra.form noValidate onSubmit={handleSubmit}>
        <Card.Header>
          <Card.Title>Book {room.name}</Card.Title>
          <Text color="fg.muted">
            {formatDate(from)} → {formatDate(to)}
          </Text>
        </Card.Header>
        <Card.Body>
          <Stack gap="4">
            {otherErrors.length > 0 && (
              <Alert.Root status="error">
                <Alert.Indicator />
                <Alert.Content>
                  {otherErrors.map((message) => (
                    <Alert.Title key={message}>{message}</Alert.Title>
                  ))}
                </Alert.Content>
              </Alert.Root>
            )}
            <Field.Root invalid={!!fieldErrors.guests}>
              <Field.Label>Guests</Field.Label>
              <NativeSelect.Root>
                <NativeSelect.Field
                  value={guests}
                  onChange={(event) => setGuests(Number(event.target.value))}
                >
                  {GUESTS_OPTIONS.map((count) => (
                    <option key={count} value={count}>
                      {count}
                    </option>
                  ))}
                </NativeSelect.Field>
                <NativeSelect.Indicator />
              </NativeSelect.Root>
              <Field.ErrorText>{fieldErrors.guests}</Field.ErrorText>
            </Field.Root>
            <Field.Root invalid={!!fieldErrors.guestName}>
              <Field.Label>Full name</Field.Label>
              <Input
                maxLength={200}
                autoComplete="name"
                value={guestName}
                onChange={(event) => setGuestName(event.target.value)}
              />
              <Field.ErrorText>{fieldErrors.guestName}</Field.ErrorText>
            </Field.Root>
            <Field.Root invalid={!!fieldErrors.guestEmail}>
              <Field.Label>Email</Field.Label>
              <Input
                type="email"
                autoComplete="email"
                value={guestEmail}
                onChange={(event) => setGuestEmail(event.target.value)}
              />
              <Field.ErrorText>{fieldErrors.guestEmail}</Field.ErrorText>
            </Field.Root>
          </Stack>
        </Card.Body>
        <Card.Footer>
          <Button type="submit" loading={submitting}>
            Confirm booking
          </Button>
          <Button type="button" variant="outline" onClick={onBack}>
            Back to rooms
          </Button>
        </Card.Footer>
      </chakra.form>
    </Card.Root>
  );
}
