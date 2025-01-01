import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ResetPassword } from '../core/services/api/resetPassword-api';

export function useResetPassword() {
  const { mutate } = useMutation({
    mutationFn: ({
      newPassword,
      rememberMe,
    }: {
      newPassword: string;
      rememberMe: boolean;
    }) =>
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
