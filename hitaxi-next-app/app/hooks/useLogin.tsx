'use client';
import { useMutation } from '@tanstack/react-query';
import { Login } from '../core/services/api/login-api';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function useLogin() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      Login({ email, password }),
    onSuccess: () => {
      toast.success('Login successfully');
      router.push('/home');
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  isPending
    ? toast.loading('loading ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');

  return { mutate };
}
