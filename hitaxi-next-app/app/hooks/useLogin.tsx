import { useMutation } from '@tanstack/react-query';
import { Login } from '../core/services/api/login-api';

export function useLogin() {
  const { mutate } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      Login({ email, password }),
    onSuccess: () => {
      console.log('Login successfully!');
    },
  });

  return { mutate };
}
