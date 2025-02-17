import { useMutation } from '@tanstack/react-query';
import { GetPendingConversations } from '../../api/convorsation/get-pending-conversation';
import toast from 'react-hot-toast';

export function useGetPendingConversation() {
  const { mutate, isPending, data } = useMutation({
    mutationFn: () => GetPendingConversations(),
    onSuccess: () => {},
    onError: (err) => {
      toast.error(err.message);
    },
  });

  isPending ? toast.loading('Getting Conversations ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending, data };
}
