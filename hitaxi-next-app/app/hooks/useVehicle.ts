 import { useQuery } from '@tanstack/react-query';

export const useGetVehicle = () => {
  const { data, isLoading, isError, error, refetch, isSuccess } = useQuery({
    queryKey: ['vehicle'],
    queryFn: async () => {
      const response = await fetch('/api/vehicle');  
      if (!response.ok) {
        throw new Error('Failed to fetch vehicle data');
      }
      return response.json();
    },
  });

  return {
    vehicle: data,
    isLoading,
    isError,
    error,
    isSuccess,
    refetch,  
  };
};