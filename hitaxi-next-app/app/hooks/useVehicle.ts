import { useQuery } from '@tanstack/react-query';
import { GetVehicle } from '../core/services/api/getVehicle-api';

export function useGetVehicle() {
  const { data, isLoading, isError, error, isSuccess } = useQuery({
    queryKey: ['vehicle'], // Ensure the query key matches the invalidation key
    queryFn: GetVehicle,
    staleTime: Infinity, // Data is always fresh unless explicitly invalidated
  });
  const vehicle = data?.vehicle; // Extract the vehicle object

  return { vehicle, isLoading, isError, error, isSuccess };
}