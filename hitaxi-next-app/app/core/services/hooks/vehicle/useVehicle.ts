import { useQuery } from '@tanstack/react-query';
import { GetVehicle } from '../../api/vehicle/get-vehicle';

export function useGetVehicle() {
  const { data, isLoading, isError, error, isSuccess, refetch } = useQuery({
    queryKey: ['vehicle'],
    queryFn: GetVehicle,
    staleTime: Infinity,
  });
  const vehicle = data || [];
  return { vehicle, isLoading, isError, error, isSuccess, refetch };
}
