'use client';
import { useMutation } from '@tanstack/react-query';
import { Login } from '../../api/auth/login-api';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { setItem } from '../../../utils/storage.service';

export function useLogin() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => Login({ email, password }),
    onSuccess: (data) => {
      toast.success('Login successfully');
     
      const { isDriver, hasCompletedSetup } = data.user;

       setItem('isDriver', isDriver);

       if (!hasCompletedSetup) {
        router.push('/setupProfile');
      } else if (isDriver) {
        router.push('/driverSetup');
      } else {
        router.push('/home');
      }
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  isPending ? toast.loading('loading ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate };
}
