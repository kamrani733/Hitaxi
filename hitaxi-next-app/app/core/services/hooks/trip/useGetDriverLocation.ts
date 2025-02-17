import { useQuery } from '@tanstack/react-query';
import { GetDriverLocation } from '../../api/trip/driver-location';

export default function useGetDriverLocation(id: string) {
  const {
    data: DriverLocation,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['DriverLocation', id],
    queryFn: () => GetDriverLocation(id),
    enabled: !!id,
    staleTime: 0,
  });

  return { DriverLocation, isLoading, isError, error };
}
