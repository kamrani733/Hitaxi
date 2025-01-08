import { useQuery } from '@tanstack/react-query';
import { GetPromo } from '../core/services/api/getPromo-api';

export function useGetPromo() {
  const {
    data: Promos,
    isLoading,
    isError,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ['Promos'],
    queryFn: GetPromo,
    staleTime: Infinity,
  });

  return { Promos, isLoading, isError, error, isSuccess };
}
