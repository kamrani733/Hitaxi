import { useQuery } from '@tanstack/react-query';
import { GetLocation } from '../../api/trip/get-location';

export function useGetLocation(id: string) {
  const {
    data: Location,
    isLoading,
    isError,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ['Location'],
    queryFn: () => GetLocation(id),
    staleTime: Infinity,
  });

  return { Location, isLoading, isError, error, isSuccess };
}
