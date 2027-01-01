import {
  Alert,
  Button,
  Card,
  Heading,
  SimpleGrid,
  Skeleton,
  Stack,
  Stat,
  Text,
} from '@chakra-ui/react';
import { getDinnerTotals } from '../api/admin.ts';
import { useFetch } from '../hooks/useFetch.ts';
import { DINNER_CUTOFF, formatDateWithWeekday } from '../utils/date.ts';

export default function AdminDinnersPage() {
  const { data, error, refetch } = useFetch(getDinnerTotals);

  function renderTotals() {
    if (error) {
      return (
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{error.message}</Alert.Title>
          </Alert.Content>
          <Button size="sm" onClick={refetch}>
            Try again
          </Button>
        </Alert.Root>
      );
    }
    if (!data) {
      return <Skeleton height="32" />;
    }
    const days = [
      { label: 'Today', ...data.today },
      { label: 'Tomorrow', ...data.tomorrow },
    ];
    return (
      <SimpleGrid columns={1} gap="4">
        {days.map(({ label, date, count }) => (
          <Card.Root key={label}>
            <Card.Body>
              <Stat.Root size="lg">
                <Stat.Label>{label}</Stat.Label>
                <Stat.ValueText>{count}</Stat.ValueText>
                <Stat.HelpText>{formatDateWithWeekday(date)}</Stat.HelpText>
              </Stat.Root>
            </Card.Body>
          </Card.Root>
        ))}
      </SimpleGrid>
    );
  }

  return (
    <Stack gap="6">
      <Stack gap="1">
        <Heading>Dinners to prepare</Heading>
        <Text color="fg.muted">
          One dinner per guest. Guests can change a dinner until {DINNER_CUTOFF}{' '}
          on the day.
        </Text>
      </Stack>
      {renderTotals()}
    </Stack>
  );
}
