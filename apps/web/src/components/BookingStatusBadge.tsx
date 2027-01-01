import { Badge } from '@chakra-ui/react';

type BookingStatusBadgeProps = {
  status: 'active' | 'cancelled';
};

export default function BookingStatusBadge({
  status,
}: BookingStatusBadgeProps) {
  return (
    <Badge colorPalette={status === 'active' ? 'green' : 'gray'}>
      {status === 'active' ? 'Active' : 'Cancelled'}
    </Badge>
  );
}
