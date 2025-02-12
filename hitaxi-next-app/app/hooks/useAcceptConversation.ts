import { useMutation } from '@tanstack/react-query';
import { AcceptConversation } from '../core/services/api/accept-conversation';

export function useAcceptConversation() {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (id: string) => AcceptConversation(id),
    onSuccess: () => {},
    onError: (error) => {
      throw error;
    },
  });

  return { mutate, isPending, data, isSuccess };
}
