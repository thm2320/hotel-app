import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import {
  Alert,
  Button,
  EmptyState,
  Heading,
  HStack,
  Pagination,
  Skeleton,
} from '@chakra-ui/react';
import { getAdminBookings } from '../api/admin.ts';
import { getRooms } from '../api/booking.ts';
import type { AdminBookingFilters } from '../api/types/index.ts';
import { useFetch } from '../hooks/useFetch.ts';
import { getHotelToday } from '../utils/date.ts';
import AdminBookingTable from '../components/AdminBookingTable.tsx';
import AdminBookingFilterForm from '../components/AdminBookingFilterForm.tsx';

export default function AdminBookingsOverviewPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const from = searchParams.get('from') || getHotelToday();
  const to = searchParams.get('to') || from; // always send both dates
  const roomId = searchParams.get('roomId') ?? '';
  const status = searchParams.get('status') ?? 'active';
  const page = Number(searchParams.get('page')) || 1;

  const fetchBookings = useCallback(
    () => getAdminBookings({ from, to, roomId, status }, page),
    [from, to, roomId, status, page],
  );
  const { data, error, isLoading, refetch } = useFetch(fetchBookings);

  const { data: rooms, error: roomsError } = useFetch(getRooms);

  function applyFilters(next: AdminBookingFilters) {
    const current = new URLSearchParams({ from, to, roomId, status });
    const params = new URLSearchParams(next);
    if (page === 1 && params.toString() === current.toString()) {
      refetch();
    } else {
      setSearchParams(params);
    }
  }

  function goToPage(nextPage: number) {
    const params = new URLSearchParams({ from, to, roomId, status });
    params.set('page', String(nextPage));
    setSearchParams(params);
  }

  function renderPager() {
    if (error || !data || data.total === 0) return null;
    return (
      <Pagination.Root
        mt="4"
        count={data.total}
        pageSize={data.pageSize}
        page={page}
        onPageChange={(details) => goToPage(details.page)}
      >
        <HStack justifyContent="space-between">
          {data.items.length > 0 && <Pagination.PageText format="long" />}
          <HStack>
            <Pagination.PrevTrigger asChild>
              <Button size="sm" variant="outline">
                Previous
              </Button>
            </Pagination.PrevTrigger>
            <Pagination.NextTrigger asChild>
              <Button size="sm" variant="outline">
                Next
              </Button>
            </Pagination.NextTrigger>
          </HStack>
        </HStack>
      </Pagination.Root>
    );
  }

  function renderList() {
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
      return <Skeleton height="48" />;
    }
    if (data.items.length === 0) {
      return (
        <EmptyState.Root>
          <EmptyState.Content>
            <EmptyState.Title>No bookings found</EmptyState.Title>
            <EmptyState.Description>
              Try other dates or filters.
            </EmptyState.Description>
          </EmptyState.Content>
        </EmptyState.Root>
      );
    }
    return (
      <div aria-busy={isLoading} style={{ opacity: isLoading ? 0.5 : 1 }}>
        <AdminBookingTable bookings={data.items} />
      </div>
    );
  }

  return (
    <>
      <Heading mb="6">Booking Overview</Heading>
      <AdminBookingFilterForm
        key={`${from}|${to}|${roomId}|${status}`}
        initialFilters={{ from, to, roomId, status }}
        rooms={rooms ?? []}
        roomsFailed={!!roomsError}
        onApply={applyFilters}
      />
      {renderList()}
      {renderPager()}
    </>
  );
}
