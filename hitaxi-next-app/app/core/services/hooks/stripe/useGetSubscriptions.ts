import { useQuery } from '@tanstack/react-query';
import { GetAllSubscriptions } from '../../api/payment/get-subscriptions';

export default function useGetSubscriptions() {
  const {
    data: subscriptions,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['Subscriptions'],
    queryFn: GetAllSubscriptions,
    staleTime: Infinity,
  });

  return { subscriptions, isLoading, isError, error };
}
