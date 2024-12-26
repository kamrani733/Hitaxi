import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { closeConversation } from '../core/services/api/chat';

export function useStartConversation() {
  const { mutate, isPending } = useMutation({
    mutationFn: (ConversationId: string) => closeConversation(ConversationId),
    onSuccess: () => {
      toast.success('Colse Conversaion');
    },
    onError: (error) => {
      toast.error(error.message);
      throw error;
    },
  });

  isPending
    ? toast.loading('Closing Conversation ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');

  return { mutate, isPending };
}
