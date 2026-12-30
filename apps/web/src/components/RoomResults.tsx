import {
  Alert,
  Button,
  Card,
  EmptyState,
  SimpleGrid,
  Skeleton,
  Text,
} from '@chakra-ui/react';
import type { Room } from '../api/types/index.ts';

type RoomResultsProps = {
  searched: boolean;
  loading: boolean;
  rooms?: Room[];
  error?: string;
  onSelect: (room: Room) => void;
};

export default function RoomResults({
  searched,
  loading,
  rooms,
  error,
  onSelect,
}: RoomResultsProps) {
  if (!searched) {
    return (
      <Text color="fg.muted">Choose your dates to see available rooms.</Text>
    );
  }

  if (loading) {
    return <Skeleton height="32" />;
  }

  if (error) {
    return (
      <Alert.Root status="error">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>{error}</Alert.Title>
        </Alert.Content>
      </Alert.Root>
    );
  }

  if (!rooms || rooms.length === 0) {
    return (
      <EmptyState.Root>
        <EmptyState.Content>
          <EmptyState.Title>
            No rooms available for these dates
          </EmptyState.Title>
          <EmptyState.Description>Try different dates.</EmptyState.Description>
        </EmptyState.Content>
      </EmptyState.Root>
    );
  }

  return (
    <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} gap="4">
      {rooms.map((room) => (
        <Card.Root key={room.id}>
          <Card.Body>
            <Card.Title>{room.name}</Card.Title>
            <Card.Description>Room for {room.capacity}</Card.Description>
          </Card.Body>
          <Card.Footer>
            <Button onClick={() => onSelect(room)}>Book this room</Button>
          </Card.Footer>
        </Card.Root>
      ))}
    </SimpleGrid>
  );
}
