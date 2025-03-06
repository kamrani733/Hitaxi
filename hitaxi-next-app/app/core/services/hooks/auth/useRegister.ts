'use client';

import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Register } from '../../api/auth/register';

export function useRegister() {
  const router = useRouter();

  const isProfileComplete = (user: any): boolean => {
    return user.fullName?.trim() || user.phoneNumber?.trim();
  };

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => Register({ email, password }),
    onSuccess: (data) => {
      toast.success('Register successfully');

      const { isDriver, ...userData } = data.user;
      const profileComplete = isProfileComplete(userData);
      if (!profileComplete) {
        router.push('/profilesetup');
      } else {
        router.push('/home');
      }
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  isPending ? toast.loading('Registering ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate };
}
