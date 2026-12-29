import { Heading } from '@chakra-ui/react';
import { useParams } from 'react-router';

export default function ManageBookingPage() {
  const { code } = useParams();
  return (
    <>
      <Heading>Booking {code}</Heading>
    </>
  );
}
