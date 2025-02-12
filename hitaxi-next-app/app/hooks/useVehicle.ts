import { useQuery } from '@tanstack/react-query';
import { GetVehicle } from '../core/services/api/getVehicle-api';

export function useGetVehicle() {
  const { data, isLoading, isError, error, isSuccess, refetch } = useQuery({
    queryKey: ['vehicle'],  
    queryFn: GetVehicle,
    staleTime: Infinity, 
  });
  const vehicle = data || [];  
  return { vehicle, isLoading, isError, error, isSuccess, refetch }; 
}