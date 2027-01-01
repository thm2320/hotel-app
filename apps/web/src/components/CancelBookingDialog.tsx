import { useState } from 'react';
import { Alert, Button, Dialog, Portal, Text } from '@chakra-ui/react';
import { ApiError } from '../api/request.ts';

type CancelBookingDialogProps = {
  code: string;
  description: string;
  warning?: string;
  onConfirm: () => Promise<void>;
};

export default function CancelBookingDialog({
  code,
  description,
  warning,
  onConfirm,
}: CancelBookingDialogProps) {
  const [open, setOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);

  async function handleCancel() {
    setErrorMessages([]);
    setIsCancelling(true);
    try {
      await onConfirm();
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
              {warning && (
                <Alert.Root status="warning" mb="4">
                  <Alert.Indicator />
                  <Alert.Content>
                    <Alert.Title>{warning}</Alert.Title>
                  </Alert.Content>
                </Alert.Root>
              )}
              <Text>{description}</Text>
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
