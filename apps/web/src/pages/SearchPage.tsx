import { useCallback, useState } from 'react';
import { Alert, Heading } from '@chakra-ui/react';
import { useNavigate, useSearchParams } from 'react-router';
import { getAvailableRooms } from '../api/booking.ts';
import type { Booking, Room } from '../api/types/index.ts';
import BookingForm from '../components/BookingForm.tsx';
import FindBookingForm from '../components/FindBookingForm.tsx';
import { useFetch } from '../hooks/useFetch.ts';
import RoomResults from '../components/RoomResults.tsx';
import SearchForm from '../components/SearchForm.tsx';

export default function SearchPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const from = searchParams.get('from') ?? '';
  const to = searchParams.get('to') ?? '';

  const fetchRooms = useCallback(() => getAvailableRooms(from, to), [from, to]);
  const {
    data: rooms = [],
    error,
    isLoading,
    refetch,
  } = useFetch(fetchRooms, Boolean(from && to));

  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [bookingWarning, setBookingWarning] = useState('');

  function handleBooked(booking: Booking) {
    navigate(`/bookings/${booking.confirmationCode}/confirmation`, {
      state: { booking },
    });
  }

  function handleConflict() {
    setBookingWarning(
      `Sorry, ${selectedRoom?.name} was just booked for these dates. Please pick another room.`,
    );
    setSelectedRoom(null);
    refetch();
  }

  return (
    <>
      <Heading mb="6">Find a room</Heading>
      <SearchForm
        key={`${from}|${to}`}
        initialFrom={from}
        initialTo={to}
        onSearch={(nextFrom, nextTo) => {
          setSelectedRoom(null);
          setBookingWarning('');
          setSearchParams({ from: nextFrom, to: nextTo });
        }}
      />
      {selectedRoom ? (
        <BookingForm
          room={selectedRoom}
          from={from}
          to={to}
          onBooked={handleBooked}
          onConflict={handleConflict}
          onBack={() => setSelectedRoom(null)}
        />
      ) : (
        <>
          {bookingWarning && (
            <Alert.Root status="warning" mb="4">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>{bookingWarning}</Alert.Title>
              </Alert.Content>
            </Alert.Root>
          )}
          <RoomResults
            searched={Boolean(from && to)}
            loading={isLoading}
            rooms={rooms}
            error={error?.message}
            onSelect={setSelectedRoom}
          />
          <Heading size="md" mt="10" mb="4">
            Already booked?
          </Heading>
          <FindBookingForm />
        </>
      )}
    </>
  );
}
