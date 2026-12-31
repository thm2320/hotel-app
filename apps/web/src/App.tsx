import { Box } from '@chakra-ui/react';
import { Route, Routes } from 'react-router';
import GuestLayout from './layouts/GuestLayout.tsx';
import SearchPage from './pages/SearchPage.tsx';
import ManageBookingPage from './pages/ManageBookingPage.tsx';
import BookingConfirmationPage from './pages/BookingConfirmationPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';

export default function App() {
  return (
    <Box colorPalette="cyan" minH="100dvh">
      <Routes>
        <Route element={<GuestLayout />}>
          <Route path="/" element={<SearchPage />} />
          <Route path="/bookings/:code" element={<ManageBookingPage />} />
          <Route
            path="/bookings/:code/confirmation"
            element={<BookingConfirmationPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Box>
  );
}
