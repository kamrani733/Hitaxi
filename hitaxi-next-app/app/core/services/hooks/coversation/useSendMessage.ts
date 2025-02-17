import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Message } from '../../../types/message.type';
import { sendMessage } from '../../api/convorsation/send-message';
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
