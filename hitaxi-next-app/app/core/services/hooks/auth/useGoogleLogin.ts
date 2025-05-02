import { useGoogleLogin } from '@react-oauth/google';
import { useMutation } from '@tanstack/react-query';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { GoogleLogin } from '../../api/auth/google-login';
import { initDataUser, miniApp } from '@telegram-apps/sdk-react';
import { useEditProfile } from '../profile/useEditProfile';
import { useGetUser } from '../profile/useUser';
import { useSendTgFirstMessage } from './useSendTgFirstMessage';

export function useLoginGoogle() {
  const router = useRouter();
  const { mutate: editProfile } = useEditProfile();
  const { User } = useGetUser();
  const { mutate: sendTelegramMessage } = useSendTgFirstMessage();

  // Use Google login hook
  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      if (!tokenResponse.code) {
        toast.error('Failed to get ID token');
        return;
      }

      // Send the ID token to the backend
      mutate({ tokenId: tokenResponse.code });
    },
    flow: 'auth-code', // This ensures we get an ID token
  });

  const { mutate, isPending, data } = useMutation({
    mutationFn: async ({ tokenId }: { tokenId: string }) => {
      const response = await GoogleLogin({ tokenId });
      return response;
    },
    onSuccess: (data) => {
      if (miniApp.isSupported()) {
        const chatId = initDataUser()?.id;
        if (chatId && User?.email && User?.chatId == null) {
          editProfile({ email: User.email, chatId: chatId.toString() });
          sendTelegramMessage(chatId.toString());
        }
      }
      router.push('/home');
    },
    onError: (err) => {
      toast.error('Login Failed, try again');
      console.error('Google Login Error:', err);
    },
  });

  useEffect(() => {
    if (isPending) {
      toast.loading('Logging in...', { id: 'LoadingToast' });
    } else {
      toast.dismiss('LoadingToast');
    }
  }, [isPending]);

  return { googleLogin, isPending, data };
}
