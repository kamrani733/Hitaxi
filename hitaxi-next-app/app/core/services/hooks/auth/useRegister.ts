'use client';

import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Register } from '../../api/auth/register';
import { useState } from 'react';

export function useRegister() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password, isDriver }: { email: string; password: string; isDriver?: boolean }) =>
      Register({ email, password, isDriver }),
    onSuccess: (data) => {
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
