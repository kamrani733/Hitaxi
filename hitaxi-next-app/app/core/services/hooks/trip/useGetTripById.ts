import { useQuery } from '@tanstack/react-query';
import { GetTrip } from '../../api/trip/trip';

export default function useGetTripById(id: string) {
  const {
    data: Trip,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['Trip', id],
    queryFn: () => GetTrip(id),
    enabled: !!id,
    staleTime: 0,
  });

  return { Trip, isLoading, isError, error };
}
