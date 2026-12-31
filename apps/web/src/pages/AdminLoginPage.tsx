import { Container, Skeleton } from '@chakra-ui/react';
import { Navigate, useNavigate } from 'react-router';
import { getMe } from '../api/admin.ts';
import AdminLoginForm from '../components/AdminLoginForm.tsx';
import { useFetch } from '../hooks/useFetch.ts';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { data: admin, isLoading } = useFetch(getMe);

  if (isLoading) {
    return (
      <Container maxW="sm" py="16">
        <Skeleton height="56" />
      </Container>
    );
  }

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <Container maxW="sm" py="16">
      <AdminLoginForm
        onLoggedIn={() => navigate('/admin', { replace: true })}
      />
    </Container>
  );
}
