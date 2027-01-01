import { Button, HStack, Pagination } from '@chakra-ui/react';

type AdminPaginationProps = {
  total: number;
  pageSize: number;
  page: number;
  onPageChange: (page: number) => void;
};

export default function AdminPagination({
  total,
  pageSize,
  page,
  onPageChange,
}: AdminPaginationProps) {
  // false for a page past the end, e.g. from an old link
  const hasItems = (page - 1) * pageSize < total;

  return (
    <Pagination.Root
      mt="4"
      count={total}
      pageSize={pageSize}
      page={page}
      onPageChange={(details) => onPageChange(details.page)}
    >
      <HStack justifyContent="space-between">
        {hasItems && <Pagination.PageText format="long" />}
        <HStack>
          <Pagination.PrevTrigger asChild>
            <Button size="sm" variant="outline">
              Previous
            </Button>
          </Pagination.PrevTrigger>
          <Pagination.NextTrigger asChild>
            <Button size="sm" variant="outline">
              Next
            </Button>
          </Pagination.NextTrigger>
        </HStack>
      </HStack>
    </Pagination.Root>
  );
}
