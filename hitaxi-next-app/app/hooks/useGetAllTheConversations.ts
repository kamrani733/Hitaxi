import { useQuery } from '@tanstack/react-query';
import { GetConversations } from '../core/services/api/get-conversations';

export default function useGetConversations() {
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

  return { conversations, isLoading, isError, error };
}
