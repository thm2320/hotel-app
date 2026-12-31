import { Box, Container, Link } from '@chakra-ui/react';
import { Link as RouterLink, Outlet } from 'react-router';

const HOTEL_NAME = 'Hotel booking';

export default function GuestLayout() {
  return (
    <>
      <Box
        as="header"
        py="4"
        bg="colorPalette.solid"
        color="colorPalette.contrast"
      >
        <Container maxW="4xl">
          <Link asChild fontWeight="bold" fontSize="xl" color="inherit">
            <RouterLink to="/">{HOTEL_NAME}</RouterLink>
          </Link>
        </Container>
      </Box>
      <Container as="main" maxW="4xl" py="8">
        <Outlet />
      </Container>
    </>
  );
}
