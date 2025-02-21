import { useQuery } from '@tanstack/react-query';
import { GetDriver } from '../../api/profile/get-driver';

export function useDriver(id: string | null) {
  const { data, isLoading, isError, error, isSuccess } = useQuery({
    queryKey: ['Driver', id],
    queryFn: () => GetDriver(id),
    staleTime: Infinity,
  });

  return { data, isLoading, isError, error, isSuccess };
}
