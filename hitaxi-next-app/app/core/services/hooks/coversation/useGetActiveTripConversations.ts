import { useQuery, useQueryClient } from '@tanstack/react-query';
import { GetActiveTripConversations } from '../../api/convorsation/get-conversations-trip';

export default function useGetActiveTripConversations(userId: string) {
  const queryClient = useQueryClient();

  const {
    data: tripConversations,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['TripConversations'],
    queryFn: GetActiveTripConversations,
  });
  const invalidateConversations = () => {
    queryClient.invalidateQueries({ queryKey: ['TripConversations'] });
  };

  return { tripConversations, isLoading, isError, error, invalidateConversations };
}
