import { useState, type SubmitEvent } from 'react';
import {
  Button,
  chakra,
  Field,
  HStack,
  Input,
  NativeSelect,
  SimpleGrid,
} from '@chakra-ui/react';
import type { AdminReviewFilters } from '../api/types/index.ts';

type AdminReviewFilterFormProps = {
  initialFilters: AdminReviewFilters;
  onApply: (filters: AdminReviewFilters) => void;
};

export default function AdminReviewFilterForm({
  initialFilters,
  onApply,
}: AdminReviewFilterFormProps) {
  const [from, setFrom] = useState(initialFilters.from);
  const [to, setTo] = useState(initialFilters.to);
  const [sort, setSort] = useState(initialFilters.sort);
  const [toError, setToError] = useState('');

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (from && to && to < from) {
      setToError('To cannot be before from');
      return;
    }
    setToError('');
    onApply({ from, to, sort }); // key order matters: the page compares the URL text
  }

  function clearDates() {
    setFrom('');
    setTo('');
    setToError('');
    onApply({ from: '', to: '', sort });
  }

  return (
    <chakra.form
      onSubmit={handleSubmit}
      borderWidth="1px"
      borderRadius="md"
      p="4"
      mb="6"
    >
      <SimpleGrid columns={{ base: 1, md: 4 }} gap="4" alignItems="end">
        <Field.Root>
          <Field.Label>From</Field.Label>
          <Input
            type="date"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
          />
        </Field.Root>
        <Field.Root invalid={!!toError}>
          <Field.Label>To</Field.Label>
          <Input
            type="date"
            value={to}
            onChange={(event) => setTo(event.target.value)}
          />
          <Field.ErrorText>{toError}</Field.ErrorText>
        </Field.Root>
        <Field.Root>
          <Field.Label>Sort</Field.Label>
          <NativeSelect.Root>
            <NativeSelect.Field
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="latest">Latest</option>
              <option value="best">Best</option>
              <option value="worst">Worst</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Field.Root>
        <Button type="submit">Show</Button>
      </SimpleGrid>
      <HStack mt="4">
        <Button type="button" size="sm" variant="outline" onClick={clearDates}>
          Show All
        </Button>
      </HStack>
    </chakra.form>
  );
}
