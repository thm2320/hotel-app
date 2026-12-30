import { useState, type SubmitEvent } from 'react';
import { Button, chakra, Field, Input, SimpleGrid } from '@chakra-ui/react';
import { addDaysIso, getTodayIso } from '../utils/date.ts';

type SearchFormProps = {
  initialFrom: string;
  initialTo: string;
  onSearch: (from: string, to: string) => void;
};

export default function SearchForm({
  initialFrom,
  initialTo,
  onSearch,
}: SearchFormProps) {
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [fromError, setFromError] = useState('');
  const [toError, setToError] = useState('');

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    let nextFromError = '';
    let nextToError = '';
    if (!from) {
      nextFromError = 'Choose a check-in date';
    } else if (from < getTodayIso()) {
      nextFromError = 'Check-in cannot be in the past';
    }
    if (!to) {
      nextToError = 'Choose a check-out date';
    } else if (from && to <= from) {
      nextToError = 'Check-out must be after check-in';
    }

    setFromError(nextFromError);
    setToError(nextToError);
    if (nextFromError || nextToError) return;

    onSearch(from, to);
  }

  return (
    <chakra.form
      noValidate
      onSubmit={handleSubmit}
      borderWidth="1px"
      borderRadius="md"
      p="4"
      mb="6"
    >
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4" alignItems="end">
        <Field.Root invalid={!!fromError}>
          <Field.Label>Check-in</Field.Label>
          <Input
            type="date"
            min={getTodayIso()}
            value={from}
            onChange={(event) => setFrom(event.target.value)}
          />
          <Field.ErrorText>{fromError}</Field.ErrorText>
        </Field.Root>
        <Field.Root invalid={!!toError}>
          <Field.Label>Check-out</Field.Label>
          <Input
            type="date"
            min={from ? addDaysIso(from, 1) : getTodayIso()}
            value={to}
            onChange={(event) => setTo(event.target.value)}
          />
          <Field.ErrorText>{toError}</Field.ErrorText>
        </Field.Root>
        <Button type="submit">Search</Button>
      </SimpleGrid>
    </chakra.form>
  );
}
