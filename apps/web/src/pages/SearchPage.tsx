import { useEffect, useState } from 'react';
import { Alert, Heading } from '@chakra-ui/react';
import { useSearchParams } from 'react-router';
import { getAvailableRooms } from '../api/booking.ts';
import type { Booking, Room } from '../api/types/index.ts';
import BookingConfirmation from '../components/BookingConfirmation.tsx';
import BookingForm from '../components/BookingForm.tsx';
import RoomResults from '../components/RoomResults.tsx';
import SearchForm from '../components/SearchForm.tsx';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const from = searchParams.get('from') ?? '';
  const to = searchParams.get('to') ?? '';

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>();
  const [rooms, setRooms] = useState<Room[]>([]);

  const [refresh, setRefresh] = useState(0); // a counter varible to trigger fetching if the booking failed due to conflict
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [bookingWarning, setBookingWarning] = useState('');
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    let ignore = false;
    if (from && to) {
      const fetchData = async () => {
        setErrorMessage(undefined);
        setIsLoading(true);

        try {
          const response = await getAvailableRooms(from, to);
          if (!ignore) {
            setRooms(response);
            setIsLoading(false);
          }
        } catch (err) {
          if (!ignore) {
            setErrorMessage(
              err instanceof Error ? err.message : 'Something went wrong',
            );
            setIsLoading(false);
          }
        }
      };
      fetchData();
    }
    return () => {
      ignore = true;
    };
  }, [from, to, refresh]);

  function handleConflict() {
    setBookingWarning(
      `Sorry, ${selectedRoom?.name} was just booked for these dates. Please pick another room.`,
    );
    setSelectedRoom(null);
    setRefresh((count) => count + 1);
  }

  if (booking) {
    return (
      <BookingConfirmation
        booking={booking}
        onReset={() => {
          setBooking(null);
          setSelectedRoom(null);
          setBookingWarning('');
          setSearchParams({});
        }}
      />
    );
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
          onBooked={setBooking}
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
            error={errorMessage}
            onSelect={setSelectedRoom}
          />
        </>
      )}
    </>
  );
}
