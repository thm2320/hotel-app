import { useState, type SubmitEvent } from 'react';
import { Button, chakra, Field, Input, Stack } from '@chakra-ui/react';
import { useNavigate } from 'react-router';

export default function FindBookingForm() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState('');

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    const trimmed = code.trim();
    if (!trimmed) {
      setCodeError('Enter your booking code');
      return;
    }

    setCodeError('');
    navigate(`/bookings/${encodeURIComponent(trimmed)}`);
  }

  return (
    <chakra.form noValidate onSubmit={handleSubmit} maxW="md">
      <Stack
        direction={{ base: 'column', sm: 'row' }}
        gap="3"
        alignItems="start"
      >
        <Field.Root invalid={!!codeError}>
          <Input
            aria-label="Booking code"
            placeholder="Booking code"
            fontFamily="mono"
            autoComplete="off"
            value={code}
            onChange={(event) => setCode(event.target.value)}
          />
          <Field.ErrorText>{codeError}</Field.ErrorText>
        </Field.Root>
        <Button type="submit">Find booking</Button>
      </Stack>
    </chakra.form>
  );
}
