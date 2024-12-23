import { useMutation } from '@tanstack/react-query';
import { Login } from '../core/services/api/login-api';
import toast from 'react-hot-toast';

export function useLogin() {
  const { mutate } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      Login({ email, password }),
    onSuccess: () => {
      toast.success('Login successfully');
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { mutate };
}
