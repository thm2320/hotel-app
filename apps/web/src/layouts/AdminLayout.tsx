import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  HStack,
  Link,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react';
import {
  Link as RouterLink,
  NavLink,
  Navigate,
  Outlet,
  useNavigate,
} from 'react-router';
import { SESSION_ENDED_EVENT, getMe, logout } from '../api/admin.ts';
import { useFetch } from '../hooks/useFetch.ts';

const ADMIN_NAME = 'Hotel admin';

const NAV_LINKS = [
  { to: '/admin', label: 'Bookings' },
  { to: '/admin/dinners', label: 'Dinners' },
  { to: '/admin/reviews', label: 'Reviews' },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const { data: admin, error, isLoading, refetch } = useFetch(getMe);
  const [sessionEnded, setSessionEnded] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');

  useEffect(() => {
    const handleSessionEnded = () => setSessionEnded(true);
    window.addEventListener(SESSION_ENDED_EVENT, handleSessionEnded);
    return () =>
      window.removeEventListener(SESSION_ENDED_EVENT, handleSessionEnded);
  }, []);

  async function handleLogout() {
    setLogoutError('');
    setLoggingOut(true);
    try {
      await logout();
      navigate('/admin/login', { replace: true });
    } catch (err) {
      setLoggingOut(false);
      setLogoutError(
        err instanceof Error
          ? err.message
          : 'Something went wrong, please try again',
      );
    }
  }

  if (sessionEnded) {
    return <Navigate to="/admin/login" replace />;
  }

  if (isLoading) {
    return (
      <Container maxW="7xl" py="8">
        <Stack gap="4">
          <Skeleton height="10" width="xs" />
          <Skeleton height="40" />
        </Stack>
      </Container>
    );
  }

  if (!admin) {
    return (
      <Container maxW="7xl" py="8">
        <Stack gap="4" alignItems="flex-start">
          <Alert.Root status="error">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>
                {error?.message ?? 'Something went wrong'}
              </Alert.Title>
            </Alert.Content>
          </Alert.Root>
          <Button onClick={refetch}>Try again</Button>
        </Stack>
      </Container>
    );
  }

  return (
    <>
      <Box
        as="header"
        py="4"
        bg="colorPalette.solid"
        color="colorPalette.contrast"
      >
        <Container maxW="7xl">
          <HStack justifyContent="space-between" wrap="wrap">
            <HStack gap="6" wrap="wrap">
              <Link asChild fontWeight="bold" fontSize="xl" color="inherit">
                <RouterLink to="/admin">{ADMIN_NAME}</RouterLink>
              </Link>
              <HStack as="nav" gap="4">
                {NAV_LINKS.map(({ to, label }) => (
                  <Link
                    key={to}
                    asChild
                    color="inherit"
                    _currentPage={{
                      fontWeight: 'bold',
                      textDecoration: 'underline',
                    }}
                  >
                    <NavLink to={to} end>
                      {label}
                    </NavLink>
                  </Link>
                ))}
              </HStack>
            </HStack>
            <HStack gap="4">
              <Text>{admin.username}</Text>
              <Button
                size="sm"
                variant="outline"
                color="inherit"
                loading={loggingOut}
                onClick={handleLogout}
              >
                Log out
              </Button>
            </HStack>
          </HStack>
        </Container>
      </Box>
      <Container as="main" maxW="7xl" py="8">
        <Stack gap="4">
          {logoutError && (
            <Alert.Root status="error">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>{logoutError}</Alert.Title>
              </Alert.Content>
            </Alert.Root>
          )}
          <Outlet />
        </Stack>
      </Container>
    </>
  );
}
