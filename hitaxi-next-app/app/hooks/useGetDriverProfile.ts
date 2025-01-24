import { useQuery } from '@tanstack/react-query';
import { GetDriverProfile } from '../core/services/api/get-driver-profile';

export function useGetDriverProfile(id: string) {
  const {
    data: DriverProfile,
    isLoading,
    isError,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ['DriverProfile'],
    queryFn: () => GetDriverProfile(id),
    staleTime: Infinity,
  });

  return { DriverProfile, isLoading, isError, error, isSuccess };
}
