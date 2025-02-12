import { useQuery, useQueryClient } from '@tanstack/react-query';
import { GetConversations } from '../core/services/api/get-conversations';

export default function useGetConversations() {
  const queryClient = useQueryClient();

  const {
    data: conversations,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['Conversations'],
    queryFn: GetConversations,
    staleTime: Infinity,
  });

  const invalidateConversations = () => {
    queryClient.invalidateQueries({ queryKey: ['Conversations'] });
  };

  return { conversations, isLoading, isError, error, invalidateConversations };
}
