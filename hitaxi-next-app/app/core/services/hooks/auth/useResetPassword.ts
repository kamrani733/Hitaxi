import { useMutation } from '@tanstack/react-query';
import { RequestResetPassword, ResetPassword, VerifyResetPassword } from '../../api/auth/reset-password';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function useResetPassword() {
  const router = useRouter();
  const { mutate: SetNewPassword, isPending: isPending_1 } = useMutation({
    mutationFn: ({ newPassword, rememberMe }: { newPassword: string; rememberMe: boolean }) =>
      ResetPassword({
        newPassword,
        rememberMe,
      }),
    onSuccess: () => {
      toast.success('Your Password Updated sucessfully');
      router.push('/profile');
    },
    onError: (error) => {
      console.error('Error during reset pass:', error);
      throw error;
    },
  });
  isPending_1 ? toast.loading('Updating Your Password ...', { id: 'LoadingToast1' }) : toast.dismiss('LoadingToast1');

  const { mutate: SendVerifyRequest, isPending: isPending_2 } = useMutation({
    mutationFn: RequestResetPassword,
    onSuccess: () => {
      toast.success('Verify Code Sent To Your Gmail');
    },
    onError: (error) => {
      console.error('Error during reset pass:', error);
      throw error;
    },
  });
  isPending_2
    ? toast.loading('Sending Code To Your Gmail ...', { id: 'LoadingToast2' })
    : toast.dismiss('LoadingToast2');

  const { mutate: SendVerifyCode, isPending: isPending_3 } = useMutation({
    mutationFn: ({ code }: { code: string }) => VerifyResetPassword({ code }),
    onSuccess: () => {
      console.log('Verification was successful');
      router.push('reset-password/createpwd');
    },
    onError: (error) => {
      console.error('Error during reset pass:', error);
      throw error;
    },
  });
  isPending_3 ? toast.loading('Checking Verify Code ...', { id: 'LoadingToast3' }) : toast.dismiss('LoadingToast3');

  return { SetNewPassword, SendVerifyCode, SendVerifyRequest, isPending_1, isPending_2, isPending_3 };
}
