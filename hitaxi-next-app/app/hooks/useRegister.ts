'use client';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Register } from '../core/services/api/register';

export function useRegister() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      Register({ email, password }),
    onSuccess: () => {
      toast.success('Register successfully');
      router.push('/profilesetup');
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  isPending
    ? toast.loading('Registering ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');

  return { mutate };
}
