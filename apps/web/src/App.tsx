import { Box, Container, Link } from '@chakra-ui/react';
import { Link as RouterLink, Route, Routes } from 'react-router';
import SearchPage from './pages/SearchPage.tsx';
import ManageBookingPage from './pages/ManageBookingPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';

const HOTEL_NAME = 'Hotel booking';

export default function App() {
  return (
    <>
      <Box as="header" borderBottomWidth="1px" py="4">
        <Container maxW="4xl">
          <Link asChild fontWeight="bold" fontSize="xl">
            <RouterLink to="/">{HOTEL_NAME}</RouterLink>
          </Link>
        </Container>
      </Box>
      <Container as="main" maxW="4xl" py="8">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/bookings/:code" element={<ManageBookingPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Container>
    </>
  );
}
