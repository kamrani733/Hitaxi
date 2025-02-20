'use client';
import { useMutation } from '@tanstack/react-query';
import { Login } from '../../api/auth/login-api';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { setItem } from '../../../utils/storage.service';

export function useLogin() {
  const router = useRouter();

  const isProfileComplete = (user: any): boolean => {
    return user.fullName?.trim() && user.phoneNumber?.trim();
  };

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => Login({ email, password }),
    onSuccess: (data) => {
      toast.success('Login successfully');

      const { isDriver, ...userData } = data.user;
      const profileComplete = isProfileComplete(userData);

      setItem('isDriver', isDriver);
      setItem('profileCompletion', profileComplete ? 100 : 0);

      if (!profileComplete) {
        router.push('/profilesetup');
      } else {
        router.push(isDriver ? '/driversetup' : '/home');
      }
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  isPending ? toast.loading('Loading...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate };
}
