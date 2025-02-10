import { useMutation } from '@tanstack/react-query';
import { MakeConversationRead } from '../core/services/api/mark-conversation-as-read';

export function useMarkConversationAsRead() {
  const { mutate, isPending, data } = useMutation({
    mutationFn: (conversationId: string) => MakeConversationRead(conversationId),
    onSuccess: () => {},
    onError: (error) => {
      throw error;
    },
  });

  return { mutate, isPending, data };
}
