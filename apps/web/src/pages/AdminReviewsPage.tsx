import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { Alert, Button, EmptyState, Heading, Skeleton } from '@chakra-ui/react';
import { getAdminReviews } from '../api/admin.ts';
import type { AdminReviewFilters } from '../api/types/index.ts';
import { useFetch } from '../hooks/useFetch.ts';
import AdminReviewCards from '../components/AdminReviewCards.tsx';
import AdminPagination from '../components/AdminPagination.tsx';
import AdminReviewFilterForm from '../components/AdminReviewFilterForm.tsx';

export default function AdminReviewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const from = searchParams.get('from') ?? '';
  const to = searchParams.get('to') ?? '';
  const sort = searchParams.get('sort') ?? 'latest';
  const page = Number(searchParams.get('page')) || 1;

  const fetchReviews = useCallback(
    () => getAdminReviews({ from, to, sort }, page),
    [from, to, sort, page],
  );
  const { data, error, isLoading, refetch } = useFetch(fetchReviews);

  function applyFilters(next: AdminReviewFilters) {
    const current = new URLSearchParams({ from, to, sort });
    const params = new URLSearchParams(next);
    if (page === 1 && params.toString() === current.toString()) {
      refetch();
    } else {
      setSearchParams(params);
    }
  }

  function goToPage(nextPage: number) {
    const params = new URLSearchParams({ from, to, sort });
    params.set('page', String(nextPage));
    setSearchParams(params);
  }

  function renderList() {
    if (error) {
      return (
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{error.message}</Alert.Title>
          </Alert.Content>
          <Button size="sm" onClick={refetch}>
            Try again
          </Button>
        </Alert.Root>
      );
    }
    if (!data) {
      return <Skeleton height="48" />;
    }
    if (data.items.length === 0) {
      return (
        <EmptyState.Root>
          <EmptyState.Content>
            <EmptyState.Title>No reviews found</EmptyState.Title>
            {(from || to) && (
              <EmptyState.Description>Try other dates.</EmptyState.Description>
            )}
          </EmptyState.Content>
        </EmptyState.Root>
      );
    }
    return (
      <div aria-busy={isLoading} style={{ opacity: isLoading ? 0.5 : 1 }}>
        <AdminReviewCards reviews={data.items} />
      </div>
    );
  }

  return (
    <>
      <Heading mb="6">Guest reviews</Heading>
      <AdminReviewFilterForm
        key={`${from}|${to}|${sort}`}
        initialFilters={{ from, to, sort }}
        onApply={applyFilters}
      />
      {renderList()}
      {!error && data && data.total > 0 && (
        <AdminPagination
          total={data.total}
          pageSize={data.pageSize}
          page={page}
          onPageChange={goToPage}
        />
      )}
    </>
  );
}
