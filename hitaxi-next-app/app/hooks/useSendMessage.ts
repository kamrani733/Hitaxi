import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { sendMessage } from '../core/services/api/start-conversation';
import { Message } from '../core/types/message.type';

export function useSendMessage() {
  const { mutate, isPending } = useMutation({
    mutationFn: (MessageObj: Message) => sendMessage(MessageObj),
    onSuccess: () => {
      toast.success('Start Conversaion');
    },
    onError: (error) => {
      toast.error(error.message);
      throw error;
    },
  });

  isPending ? toast.loading('Starting Conversation ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending };
}
