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
    enabled: !!id, // Only run the query if tripId is available
    queryFn: () => GetTrip(id),
    staleTime: 0, // Ensure the data is always fresh
  });

  return { Trip, isLoading, isError, error };
}
