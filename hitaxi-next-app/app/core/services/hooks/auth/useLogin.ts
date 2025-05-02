'use client';

import { useMutation } from '@tanstack/react-query';
import { Login } from '../../api/auth/login-api';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { initDataUser, miniApp } from '@telegram-apps/sdk-react';
import { useEditProfile } from '../profile/useEditProfile';
import { useGetUser } from '../profile/useUser';
import { useSendTgFirstMessage } from './useSendTgFirstMessage';
import { useDispatch } from 'react-redux';
import { setLoggedRecently } from '@/app/lib/features/authSlice';

export function useLogin() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation(['auth']);
  const { mutate: editProfile } = useEditProfile();
  const { User } = useGetUser();
  const { mutate: sendTelegramMessage } = useSendTgFirstMessage();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => Login({ email, password }),
    onSuccess: () => {
      if (miniApp.isSupported()) {
        const chatId = initDataUser()?.id;
        if (chatId && User?.email && User?.chatId == null) {
          editProfile({ email: User.email, chatId: chatId.toString() });
          sendTelegramMessage(chatId.toString());
        }
      }

      dispatch(setLoggedRecently(true));
      router.push('/home');
    },
    onError: (err) => {
      toast.error(t('errors.loginFailed'));
      console.log(err);
    },
  });

  isPending ? toast.loading(t('login.loggingIn'), { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate };
}
