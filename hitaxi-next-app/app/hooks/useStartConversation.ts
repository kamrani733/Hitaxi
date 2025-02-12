import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { startConversation } from '../core/services/api/start-conversation';
import { Conversation, PendingConversation } from '../core/types/conversation.type';
import { setItem } from '../core/utils/storage.service';

export default function useStartConversation() {
  const mutation = useMutation({
    mutationFn: (conversationObj: PendingConversation) => startConversation(conversationObj),
    onSuccess: (response) => {
      const conversationId = response.data.conversationId; // Accessing conversationId from the response data

      toast.success('Conversation Request Sent successfully. Please wait for operator to accept the request.');
      setItem('conversationId', conversationId);
    },
    onError: (error: any) => {
      console.error('Error starting conversation:', error);
      toast.error('Failed to start conversation.');
    },
  });

  return mutation;
}
