import { Box } from '@chakra-ui/react';
import { Route, Routes } from 'react-router';
import GuestLayout from './layouts/GuestLayout.tsx';
import AdminLayout from './layouts/AdminLayout.tsx';
import SearchPage from './pages/SearchPage.tsx';
import ManageBookingPage from './pages/ManageBookingPage.tsx';
import BookingConfirmationPage from './pages/BookingConfirmationPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
import AdminLoginPage from './pages/AdminLoginPage.tsx';
import AdminBookingsPage from './pages/AdminBookingsPage.tsx';
import AdminBookingPage from './pages/AdminBookingPage.tsx';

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
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminBookingsPage />} />
          <Route path="bookings/:id" element={<AdminBookingPage />} />
        </Route>
      </Routes>
    </Box>
  );
}
