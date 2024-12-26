import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { startConversation } from '../core/services/api/chat';
import { Conversation } from '../core/types/conversation.type';

export function useStartConversation() {
  const { mutate, isPending } = useMutation({
    mutationFn: (ConversationObj: Conversation) =>
      startConversation(ConversationObj),
    onSuccess: () => {
      toast.success('Start Conversaion');
    },
    onError: (error) => {
      toast.error(error.message);
      throw error;
    },
  });

  isPending
    ? toast.loading('Starting Conversation ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');

  return { mutate, isPending };
}
