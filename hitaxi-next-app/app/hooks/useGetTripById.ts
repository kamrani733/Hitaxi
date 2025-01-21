import { useQuery } from '@tanstack/react-query';
import { GetTrip } from '../core/services/api/trip';

export default function useGetTripById(id: string) {
  const {
    data: Trip,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['Trip', id],
    queryFn: () => GetTrip(id),
    staleTime: Infinity,
  });

  return { Trip, isLoading, isError, error };
}
