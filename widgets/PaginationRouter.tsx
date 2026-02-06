'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Pagination from '@/components/Pagination';

const PaginationRouter = ({
  basePath,
  currentPage,
  totalPages,
  hasMorePages,
}: PaginationRouter) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set('page', String(page));

    router.push(`${basePath}?${params.toString()}`);
  };

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      hasMorePages={hasMorePages}
      onPageChange={handlePageChange}
    />
  );
};

export default PaginationRouter;
