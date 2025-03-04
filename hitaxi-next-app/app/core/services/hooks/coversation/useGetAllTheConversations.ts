import { useQuery, useQueryClient } from '@tanstack/react-query';
import { GetConversations } from '../../api/convorsation/get-conversations';

export default function useGetAllConversations() {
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
