import { useQuery, useQueryClient } from '@tanstack/react-query';
import { GetActiveCustomerServiceConversations } from '../../api/convorsation/get-conversations-customer';

export default function useGetActiveCustomerConversations() {
  const queryClient = useQueryClient();

  const {
    data: customerConversations,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['CustomerConversations'],
    queryFn: GetActiveCustomerServiceConversations,
    staleTime: Infinity,
  });

  const invalidateConversations = () => {
    queryClient.invalidateQueries({ queryKey: ['CustomerConversations'] });
  };

  return { customerConversations, isLoading, isError, error, invalidateConversations };
}
