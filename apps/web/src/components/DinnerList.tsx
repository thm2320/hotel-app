import { useState } from 'react';
import {
  Alert,
  Badge,
  Box,
  Button,
  Checkbox,
  Heading,
  HStack,
  Stack,
  Text,
} from '@chakra-ui/react';
import { ApiError, updateDinners } from '../api/booking.ts';
import type { Booking } from '../api/types/index.ts';
import {
  formatDateWithWeekday,
  getHotelToday,
  getDinnerDates,
  isDinnerLocked,
} from '../utils/date.ts';

type DinnerListProps = {
  booking: Booking;
  onChange: (booking: Booking) => void;
};

export default function DinnerList({ booking, onChange }: DinnerListProps) {
  const [draft, setDraft] = useState<string[]>(booking.dinners);
  const [isShowPast, setIsShowPast] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);
  const [savedMessage, setSavedMessage] = useState('');

  const today = getHotelToday();
  const dinnerDates = getDinnerDates(booking.from, booking.to);
  const firstUpcomingIndex = dinnerDates.findIndex((date) => date >= today);
  const pastCount =
    firstUpcomingIndex === -1 ? dinnerDates.length : firstUpcomingIndex;
  const pastDinnerDates = dinnerDates.slice(0, pastCount);
  const shownDinnerDates = isShowPast
    ? dinnerDates
    : dinnerDates.slice(pastCount);

  const changes = Object.fromEntries(
    dinnerDates
      .filter(
        (dinnerDate) =>
          draft.includes(dinnerDate) !== booking.dinners.includes(dinnerDate),
      )
      .map((dinnerDate) => [dinnerDate, draft.includes(dinnerDate)]),
  );
  const hasChanges = Object.keys(changes).length > 0;

  // select all only changes the dates shown that are not after cutoff
  // the dates are sorted, so the ones after cutoff come first
  const firstEditableIndex = shownDinnerDates.findIndex(
    (date) => !isDinnerLocked(date),
  );
  const editableDates =
    firstEditableIndex === -1 ? [] : shownDinnerDates.slice(firstEditableIndex);
  const selectedCount = editableDates.filter((date) =>
    draft.includes(date),
  ).length;
  const allChecked =
    editableDates.length > 0 && selectedCount === editableDates.length;

  function toggleAll(checked: boolean) {
    setSavedMessage('');
    setDraft((current) => [
      ...current.filter((date) => !editableDates.includes(date)),
      ...(checked ? editableDates : []),
    ]);
  }

  function toggle(date: string, checked: boolean) {
    setSavedMessage('');
    setDraft((current) =>
      checked ? [...current, date] : current.filter((n) => n !== date),
    );
  }

  function handleUndo() {
    setDraft(booking.dinners);
    setErrorMessages([]);
    setSavedMessage('');
  }

  async function handleSave() {
    setErrorMessages([]);
    setSavedMessage('');
    setIsSaving(true);
    try {
      const updated = await updateDinners(booking.confirmationCode, changes);
      setDraft(updated.dinners);
      onChange(updated);
      setSavedMessage('Dinners saved');
    } catch (err) {
      setErrorMessages(
        err instanceof ApiError
          ? err.messages
          : ['Something went wrong, please try again'],
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Stack gap="4" alignItems="flex-start">
      <Heading size="md">Dinners</Heading>
      <Text color="fg.muted">
        Dinner can be changed until 14:00 (UK time) on the day
      </Text>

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
      {savedMessage && (
        <Alert.Root status="success">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{savedMessage}</Alert.Title>
          </Alert.Content>
        </Alert.Root>
      )}

      {pastDinnerDates.length > 0 && (
        <Button
          variant="plain"
          size="sm"
          onClick={() => setIsShowPast((current) => !current)}
        >
          {isShowPast
            ? 'Hide past dinners'
            : `Show past dinners (${pastDinnerDates.length})`}
        </Button>
      )}
      {shownDinnerDates.length === 0 && (
        <Text color="fg.muted">No dinners left to change</Text>
      )}

      {editableDates.length > 0 && (
        <Checkbox.Root
          checked={
            allChecked ? true : selectedCount > 0 ? 'indeterminate' : false
          }
          onCheckedChange={({ checked }) => toggleAll(checked === true)}
          disabled={isSaving}
          w="full"
          maxW="sm"
          px="3"
          justifyContent="flex-end"
        >
          <Checkbox.HiddenInput />
          <Checkbox.Label>Select all dinners</Checkbox.Label>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
        </Checkbox.Root>
      )}

      <Stack gap="3" w="full" maxW="sm">
        {shownDinnerDates.map((date) => {
          const isLocked = isDinnerLocked(date);
          const isToday = date === today;
          const palette = isToday
            ? isLocked
              ? 'orange'
              : 'blue'
            : undefined;
          const badgeLabel =
            date < today
              ? 'Past'
              : isLocked
                ? 'Today · closed'
                : isToday
                  ? 'Today'
                  : '';
          return (
            <Checkbox.Root
              key={date}
              colorPalette={palette}
              w="full"
              gap="3"
              px="3"
              py="2"
              borderRadius="md"
              bg={isToday ? 'colorPalette.subtle' : undefined}
              borderWidth={isToday ? '1px' : undefined}
              borderColor={isToday ? 'colorPalette.muted' : undefined}
              _hover={{ bg: isToday ? 'colorPalette.muted' : 'bg.muted' }}
              checked={draft.includes(date)}
              onCheckedChange={({ checked }) => toggle(date, checked === true)}
              disabled={isLocked || isSaving}
            >
              <Checkbox.HiddenInput />
              <HStack gap="2">
                <Checkbox.Label
                  color={isLocked && !isToday ? 'fg.muted' : undefined}
                >
                  {formatDateWithWeekday(date)}
                </Checkbox.Label>
                {badgeLabel && (
                  <Badge colorPalette={isToday ? undefined : 'gray'}>
                    {badgeLabel}
                  </Badge>
                )}
              </HStack>
              <Box
                flex="1"
                alignSelf="center"
                borderBottomWidth="2px"
                borderStyle="dotted"
              />
              <Checkbox.Control>
                <Checkbox.Indicator />
              </Checkbox.Control>
            </Checkbox.Root>
          );
        })}
      </Stack>

      <HStack gap="3">
        <Button loading={isSaving} disabled={!hasChanges} onClick={handleSave}>
          Save dinners
        </Button>
        <Button
          variant="ghost"
          disabled={!hasChanges || isSaving}
          onClick={handleUndo}
        >
          Undo changes
        </Button>
      </HStack>
    </Stack>
  );
}
