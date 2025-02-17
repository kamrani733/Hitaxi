import { useMutation } from '@tanstack/react-query';
import { ResetPassword } from '../../api/auth/reset-password';

export function useResetPassword() {
  const { mutate } = useMutation({
    mutationFn: ({ newPassword, rememberMe }: { newPassword: string; rememberMe: boolean }) =>
      ResetPassword({
        newPassword,
        rememberMe,
      }),
    onSuccess: () => {
      console.log('success');
    },
    onError: (error) => {
      console.error('Error during reset pass:', error);
      throw error;
    },
  });

  return { mutate };
}
