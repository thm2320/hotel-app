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
import type { AdminBookingFilters, Room } from '../api/types/index.ts';
import { addDaysIso, getHotelToday } from '../utils/date.ts';

const DEFAULT_ROOM_ID = '';
const DEFAULT_STATUS = 'active';

type AdminBookingFilterFormProps = {
  initialFilters: AdminBookingFilters;
  rooms: Room[];
  roomsFailed: boolean;
  onApply: (filters: AdminBookingFilters) => void;
};

export default function AdminBookingFilterForm({
  initialFilters,
  rooms,
  roomsFailed,
  onApply,
}: AdminBookingFilterFormProps) {
  const [from, setFrom] = useState(initialFilters.from);
  const [to, setTo] = useState(initialFilters.to);
  const [roomId, setRoomId] = useState(initialFilters.roomId);
  const [status, setStatus] = useState(initialFilters.status);
  const [fromError, setFromError] = useState('');
  const [toError, setToError] = useState('');

  function apply(filters: AdminBookingFilters) {
    // key order matters: applyFilters compares the URL text
    const { from, to, roomId, status } = filters;
    onApply({ from, to, roomId, status });
  }

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    const nextFromError = from ? '' : 'Choose a from date';
    let nextToError = '';
    if (!to) {
      nextToError = 'Choose a to date';
    } else if (from && to < from) {
      nextToError = 'To cannot be before from';
    }

    setFromError(nextFromError);
    setToError(nextToError);
    if (nextFromError || nextToError) return;

    apply({ from, to, roomId, status });
  }

  function applyQuick(nextFrom: string, nextTo: string) {
    setFrom(nextFrom);
    setTo(nextTo);
    setFromError('');
    setToError('');
    setRoomId(DEFAULT_ROOM_ID);
    setStatus(DEFAULT_STATUS);
    apply({
      from: nextFrom,
      to: nextTo,
      roomId: DEFAULT_ROOM_ID,
      status: DEFAULT_STATUS,
    });
  }

  const today = getHotelToday();

  return (
    <chakra.form
      noValidate
      onSubmit={handleSubmit}
      borderWidth="1px"
      borderRadius="md"
      p="4"
      mb="6"
    >
      <SimpleGrid columns={{ base: 1, md: 5 }} gap="4" alignItems="end">
        <Field.Root invalid={!!fromError}>
          <Field.Label>From</Field.Label>
          <Input
            type="date"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
          />
          <Field.ErrorText>{fromError}</Field.ErrorText>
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
          <Field.Label>Room</Field.Label>
          <NativeSelect.Root>
            <NativeSelect.Field
              value={roomId}
              onChange={(event) => setRoomId(event.target.value)}
            >
              <option value="">All rooms</option>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
          {roomsFailed && (
            <Field.HelperText>Could not load rooms</Field.HelperText>
          )}
        </Field.Root>
        <Field.Root>
          <Field.Label>Status</Field.Label>
          <NativeSelect.Root>
            <NativeSelect.Field
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="cancelled">Cancelled</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Field.Root>
        <Button type="submit">Show</Button>
      </SimpleGrid>
      <HStack mt="4" wrap="wrap">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => applyQuick(today, today)}
        >
          Today
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => applyQuick(addDaysIso(today, 1), addDaysIso(today, 1))}
        >
          Tomorrow
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => applyQuick(today, addDaysIso(today, 6))}
        >
          Next 7 days
        </Button>
      </HStack>
    </chakra.form>
  );
}
