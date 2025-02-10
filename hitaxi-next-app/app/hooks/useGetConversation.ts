import { useMutation, useQuery } from '@tanstack/react-query';
import { getConversation } from '../core/services/api/start-conversation';
import { removeItem } from '../core/utils/storage.service';

export default function useGetConversation() {
  const mutation = useMutation({
    mutationFn: (conversationId: string) => getConversation(conversationId),
    onSuccess: (response) => {
      const conversationStatus = response.data.status; // Accessing conversationId from the response data
      if (conversationStatus == 1) removeItem('conversationId');
    },
    onError: (error: any) => {
      console.error('Error starting conversation:', error);
    },
  });

  return mutation;
}
