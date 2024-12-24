import { useQuery } from '@tanstack/react-query';
import { GetAddresses } from '../core/services/api/addresses';

export default function useGetAddresses() {
  const {
    data: Addresses,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['Addresses'],
    queryFn: GetAddresses,
    staleTime: Infinity,
  });

  return { Addresses, isLoading, isError, error };
}
