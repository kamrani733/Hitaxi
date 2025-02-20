import { useMutation } from '@tanstack/react-query';
import { RequestResetPassword, ResetPassword, VerifyResetPassword } from '../../api/auth/reset-password';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { ForgotPassword, RequestForgotPassword, VerifyForgotPassword } from '../../api/auth/forgot-password';

export function useForgotPassword() {
  const router = useRouter();

  const { mutate: SetNewPassword, isPending: isPending_1 } = useMutation({
    mutationFn: ({ newPassword, email }: { newPassword: string; email: string }) =>
      ForgotPassword({ email: email, newPassword: newPassword }),
    onSuccess: () => {
      toast.success('Your Password Updated sucessfully');
      router.push('/login/pwd');
    },
    onError: (error) => {
      console.error('Error during Forgot pass:', error);
      throw error;
    },
  });
  isPending_1 ? toast.loading('Updating Your Password ...', { id: 'LoadingToast1' }) : toast.dismiss('LoadingToast1');

  const { mutate: SendVerifyRequest, isPending: isPending_2 } = useMutation({
    mutationFn: ({ email }: { email: string }) => RequestForgotPassword({ email: email }),
    onSuccess: () => {
      toast.success('Verify Code Sent To Your Gmail');
      router.push('/login/forgotpwd/OTP');
    },
    onError: (error) => {
      console.error('Error during Sending Verify Code:', error);
      throw error;
    },
  });
  isPending_2
    ? toast.loading('Sending Code To Your Gmail ...', { id: 'LoadingToast2' })
    : toast.dismiss('LoadingToast2');

  const { mutate: SendVerifyCode, isPending: isPending_3 } = useMutation({
    mutationFn: ({ code, email }: { code: string; email: string }) =>
      VerifyForgotPassword({ code: code, email: email }),
    onSuccess: () => {
      console.log('Verification was successful');
      router.push('/login/forgotpwd/createpwd');
    },
    onError: (error) => {
      console.error('Error during reset pass:', error);
      throw error;
    },
  });
  isPending_3 ? toast.loading('Checking Verify Code ...', { id: 'LoadingToast3' }) : toast.dismiss('LoadingToast3');

  return { SetNewPassword, SendVerifyCode, SendVerifyRequest };
}
