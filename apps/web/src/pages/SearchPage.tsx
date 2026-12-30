import { useEffect, useState } from 'react';
import { Heading } from '@chakra-ui/react';
import { useSearchParams } from 'react-router';
import { getAvailableRooms } from '../api/booking.ts';
import type { Room } from '../api/types/index.ts';
import RoomResults from '../components/RoomResults.tsx';
import SearchForm from '../components/SearchForm.tsx';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const from = searchParams.get('from') ?? '';
  const to = searchParams.get('to') ?? '';

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>();
  const [rooms, setRooms] = useState<Room[]>([]);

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
  }, [from, to]);

  return (
    <>
      <Heading mb="6">Find a room</Heading>
      <SearchForm
        key={`${from}|${to}`}
        initialFrom={from}
        initialTo={to}
        onSearch={(nextFrom, nextTo) => {
          setSearchParams({ from: nextFrom, to: nextTo });
        }}
      />
      <RoomResults
        searched={Boolean(from && to)}
        loading={isLoading}
        rooms={rooms}
        error={errorMessage}
      />
    </>
  );
}
