'use client';

import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Register } from '../../api/auth/register';
import { useState } from 'react';
import { useGetUser } from '../profile/useUser';
import { useEditProfile } from '../profile/useEditProfile';
import { useSendTgFirstMessage } from './useSendTgFirstMessage';
import { initDataUser, miniApp } from '@telegram-apps/sdk-react';

export function useRegister() {
  const router = useRouter();
  const { mutate: editProfile } = useEditProfile();
  const { User } = useGetUser();
  const { mutate: sendTelegramMessage } = useSendTgFirstMessage();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password, isDriver }: { email: string; password: string; isDriver?: boolean }) =>
      Register({ email, password, isDriver }),
    onSuccess: (data) => {
      if (miniApp.isSupported()) {
        const chatId = initDataUser()?.id;
        if (chatId && User?.email && User?.chatId == null) {
          editProfile({ email: User.email, chatId: chatId.toString() });
          sendTelegramMessage(chatId.toString());
        }
      }

      router.push('/profilesetup');
      console.log(data);
    },
    onError: (err) => {
      toast.error('Reginster Failed , try agian');
      console.log(err);
    },
  });

  isPending ? toast.loading('Registering ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate };
}
