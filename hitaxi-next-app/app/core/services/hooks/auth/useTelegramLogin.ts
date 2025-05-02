'use client';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { TelegramRegister } from '../../api/auth/telegram';
import { ITelegramUser } from '@/app/core/types/telegram-user.type';
import { initDataUser } from '@telegram-apps/sdk-react';
import { useGetUser } from '../profile/useUser';
import { useSendTgFirstMessage } from './useSendTgFirstMessage';
import { useEditProfile } from '../profile/useEditProfile';

export function useTelegramLogin() {
  const router = useRouter();
  const { mutate: editProfile } = useEditProfile();
  const { User } = useGetUser();
  const { mutate: sendTelegramMessage } = useSendTgFirstMessage();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ user, hash }: { user: ITelegramUser; hash: string }) => TelegramRegister({ user, hash }),
    onSuccess: () => {
      toast.success('Login successfully');

      const chatId = initDataUser()?.id;
      if (chatId && User?.email && User?.chatId == null) {
        editProfile({ email: User.email, chatId: chatId.toString() });
        sendTelegramMessage(chatId.toString());
      }

      router.push('/home');
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  isPending ? toast.loading('loading ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate };
}
