import { useQuery } from '@tanstack/react-query';
import { GetDriver } from '../../api/profile/get-driver';

export function useGetDriverProfile(id: string | null) {
  const {
    data: DriverProfile,
    isLoading,
    isError,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ['DriverProfile', id],
    queryFn: () => GetDriver(id),
  });

  return { DriverProfile, isLoading, isError, error, isSuccess };
}
