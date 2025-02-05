import { useQuery } from '@tanstack/react-query';
import { GetVehicle } from '../core/services/api/getVehicle-api';

export function useGetVehicle() {
  const { data, isLoading, isError, error, isSuccess } = useQuery({
    queryKey: ['vehicle'],  
    queryFn: GetVehicle,
    staleTime: Infinity, 
  });

  console.log(data, "data");  

  const vehicle = data || [];  

  console.log(vehicle, "vehicle"); 

  return { vehicle, isLoading, isError, error, isSuccess };
}
