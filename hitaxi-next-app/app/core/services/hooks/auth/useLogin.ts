'use client';

import { useMutation } from '@tanstack/react-query';
import { Login } from '../../api/auth/login-api';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

export function useLogin() {
  const router = useRouter();
  const { t } = useTranslation(['auth']);

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => Login({ email, password }),
    onSuccess: () => {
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
