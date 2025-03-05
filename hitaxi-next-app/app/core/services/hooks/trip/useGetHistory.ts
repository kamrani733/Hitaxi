import { useQuery } from '@tanstack/react-query';
import { GetHistory } from '../../api/trip/history';

export default function useGetHistory(id: string, pageNumber: number, pageSize: number, status: number) {
  const {
    data: History,
    isLoading,
    isError,
    error,
    isRefetching,
  } = useQuery({
    queryKey: ['History', pageNumber, status],
    queryFn: () => GetHistory(id, pageNumber, pageSize, status),
  });

  return { History, isLoading, isError, error, isRefetching };
}
