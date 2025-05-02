'use client';

import { useMutation } from '@tanstack/react-query';
import { SendTgFirstMessage } from '../../api/auth/send-tg-first-message';

export function useSendTgFirstMessage() {
  const { mutate } = useMutation({
    mutationFn: (chatId: string) => SendTgFirstMessage(chatId),
    onSuccess: () => {
      console.log('telegram', 'telegram message was sent');
    },
    onError: (err) => {
      console.log('telegram', 'error for sending message');
      console.log(err);
    },
  });

  return { mutate };
}
