import { useQuery } from '@tanstack/react-query';
import { GetAllTrips } from '../../api/trip/all-trips';

export default function useGetAllTrips() {
  const {
    data: AllTrips,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['AllTrips'],
    queryFn: () => GetAllTrips(),
  });

  return { AllTrips, isLoading, isError, error };
}
