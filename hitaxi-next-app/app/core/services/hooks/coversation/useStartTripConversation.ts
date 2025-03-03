import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { PendingConversation } from '../../../types/conversation.type';
import { setItem } from '../../../utils/storage.service';
import { startTripConversation } from '../../api/convorsation/start-trip-conversation';

export default function useStartTripConversation() {
  const mutation = useMutation({
    mutationFn: (conversationObj: PendingConversation) => startTripConversation(conversationObj),
    onSuccess: (response) => {
      const conversationId = response.data.conversationId;
      setItem('conversationId', conversationId);
    },
    onError: (error: any) => {
      console.error('Error starting conversation:', error);
    },
  });

  return mutation;
}
