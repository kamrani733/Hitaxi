import { useQuery } from '@tanstack/react-query';
import { GetVehicle } from '../core/services/api/getVehicle-api';

export function useGetVehicle() {
  const { data, isLoading, isError, error, isSuccess } = useQuery({
    queryKey: ['vehicle'], // Ensure the query key matches the invalidation key
    queryFn: GetVehicle,
    staleTime: Infinity, // Data is always fresh unless explicitly invalidated
  });

  console.log(data, "data"); // Debugging log

  const vehicle = data || []; // Assign the entire data array directly

  console.log(vehicle, "vehicle"); // Debugging log

  return { vehicle, isLoading, isError, error, isSuccess };
}
