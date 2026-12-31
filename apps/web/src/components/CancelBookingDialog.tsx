import { useState } from 'react';
import { Alert, Button, Dialog, Portal, Text } from '@chakra-ui/react';
import { cancelBooking } from '../api/booking.ts';
import { ApiError } from '../api/request.ts';
import type { Booking } from '../api/types/index.ts';

type CancelBookingDialogProps = {
  code: string;
  onChange: (booking: Booking) => void;
};

export default function CancelBookingDialog({
  code,
  onChange,
}: CancelBookingDialogProps) {
  const [open, setOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);

  async function handleCancel() {
    setErrorMessages([]);
    setIsCancelling(true);
    try {
      const booking = await cancelBooking(code);
      onChange(booking);
      setOpen(false);
    } catch (err) {
      setErrorMessages(
        err instanceof ApiError
          ? err.messages
          : ['Something went wrong, please try again'],
      );
    } finally {
      setIsCancelling(false);
    }
  }

  return (
    <Dialog.Root
      role="alertdialog"
      open={open}
      onOpenChange={(details) => {
        setOpen(details.open);
        setErrorMessages([]);
      }}
    >
      <Dialog.Trigger asChild>
        <Button colorPalette="red" variant="outline">
          Cancel booking
        </Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Cancel booking {code}?</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              {errorMessages.length > 0 && (
                <Alert.Root status="error" mb="4">
                  <Alert.Indicator />
                  <Alert.Content>
                    {errorMessages.map((message) => (
                      <Alert.Title key={message}>{message}</Alert.Title>
                    ))}
                  </Alert.Content>
                </Alert.Root>
              )}
              <Text>
                This frees the room and removes your dinners. You can't undo
                this.
              </Text>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline" disabled={isCancelling}>
                  Keep booking
                </Button>
              </Dialog.ActionTrigger>
              <Button
                colorPalette="red"
                loading={isCancelling}
                onClick={handleCancel}
              >
                Yes, cancel
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
