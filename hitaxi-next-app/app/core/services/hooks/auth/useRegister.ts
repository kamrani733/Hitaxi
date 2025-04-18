'use client';

import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Register } from '../../api/auth/register';
import { useDispatch } from 'react-redux';
import { setLoggedRecently } from '@/app/lib/features/authSlice';

export function useRegister() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password, isDriver }: { email: string; password: string; isDriver?: boolean }) =>
      Register({ email, password, isDriver }),
    onSuccess: () => {
      dispatch(setLoggedRecently(true));
      router.push('/profilesetup');
    },
    onError: () => {
      toast.error('Reginster Failed , try agian');
    },
  });

  isPending ? toast.loading('Registering ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate };
}
