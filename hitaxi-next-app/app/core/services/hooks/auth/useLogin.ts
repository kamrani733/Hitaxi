'use client';

import { useMutation } from '@tanstack/react-query';
import { Login } from '../../api/auth/login-api';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function useLogin() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => Login({ email, password }),
    onSuccess: () => {
      router.push('/home');
    },
    onError: (err) => {
      toast.error('Login Failed , try again');
      console.log(err);
    },
  });

  isPending ? toast.loading('Login ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate };
}
