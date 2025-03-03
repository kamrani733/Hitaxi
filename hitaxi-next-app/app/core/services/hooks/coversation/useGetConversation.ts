import { useMutation, useQuery } from '@tanstack/react-query';
import { removeItem } from '@/app/core/utils/storage.service';
import { GetConversation } from '../../api/convorsation/get-conversation';

export default function useGetConversation() {
  const mutation = useMutation({
    mutationFn: (conversationId: string | null) =>
      conversationId ? GetConversation(conversationId) : Promise.reject(new Error('conversationId is null')),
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
