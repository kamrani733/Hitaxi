import { useQuery } from '@tanstack/react-query';
import { GetTrip } from '../core/services/api/trip';

export default function useGetTripById(id: string) {
  const {
    data: Trip,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['Trip', id], // Unique query key for each trip
    queryFn: () => GetTrip(id), // Function to fetch trip data
    enabled: !!id, // Only run the query if tripId is available
    staleTime: 0, // Ensure the data is never considered stale
  });

  return { Trip, isLoading, isError, error };
}
