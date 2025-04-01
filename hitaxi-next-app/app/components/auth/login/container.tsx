'use client';

import LoginLogo from '@/public/svg/login-logo.svg';
import TelegramIcon from '@/public/svg/telegram-icon.svg';
import GoogleIcon from '@/public/svg/google-icon.svg';
import AppleIcon from '@/public/svg/apple-icon.svg';
import Link from 'next/link';
import { useGoogleLogin } from '@react-oauth/google';
import { useAuth } from '@/app/components/providers/AuthProvider';
import { useRouter } from 'next/navigation';
import { TelegramContext } from '@/app/components/providers/TelegramProvider';
import { useContext } from 'react';
import toast from 'react-hot-toast';
import { useTelegramLogin } from '@/app/core/services/hooks/auth/useTelegramLogin';

export default function Container(): JSX.Element {
  const router = useRouter();
  const googleLogin = useGoogleLogin({
    onSuccess: async (response) => {
      try {
        console.log('test');
        // Perform your login logic here using response.access_token or response.id_token
        router.push('/home');
      } catch (error: any) {
        console.error('Google Login Error:', error);
        toast.error(error.message || 'Google login failed');
      }
    },
    onError: () => {
      toast.error('Login Failed');
    },
    flow: 'implicit', // Specify the flow type
    scope: 'openid email profile', // Specify the required scopes
  });

  const { webApp, user } = useContext(TelegramContext); // Directly access context
  const { mutate: telegramMutate } = useTelegramLogin(); // Renamed to avoid conflict

  const handleTelegramLogin = async () => {
    if (!user || !webApp) {
      toast.error('Telegram user data not available');
      return;
    }

    try {
      const body = {
        user: {
          id: user.id,
          first_name: user.first_name,
          last_name: user.last_name,
          username: user.username,
          language_code: user.language_code,
          photo_url: user.photo_url,
          allows_write_to_pm: user.allows_write_to_pm,
        },
        hash: webApp.initDataUnsafe.hash, // Use hash from the Telegram WebApp
      };

      telegramMutate(body); // Call the mutate function from the useTelegramRegister hook
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong');
    }
  };

  return (
    <div className="w-full flex flex-col flex-grow">
      <div className="flex flex-col items-center justify-center space-y-6 py-6">
        <LoginLogo />
        <h1 className="text-center">Let&apos;s you in</h1>
        <div className="flex flex-col flex-grow justify-center space-y-4 w-full">
          <div className="flex flex-col items-center justify-center w-full">
            <button className="default-btn" onClick={() => handleTelegramLogin()}>
              <TelegramIcon className="mr-3" /> Continue with Telegram
            </button>
          </div>

          <div className="flex flex-col items-center justify-center ">
            <button onClick={() => googleLogin()} className="default-btn">
              <GoogleIcon className="mr-3" /> Continue with Google
            </button>
          </div>

          <div className="flex flex-col items-center justify-center">
            <button className="default-btn">
              <AppleIcon className="mr-3" /> Continue with Apple
            </button>
          </div>

          <div className="flex flex-row items-center justify-center text-base">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-[100px] sm:w-[155px]"
              height="2"
              viewBox="0 0 155 2"
              fill="none"
            >
              <line y1="0.75" x2="155" y2="0.75" stroke="#35383F" />
            </svg>
            Or
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-[100px] sm:w-[155px]"
              height="2"
              viewBox="0 0 155 2"
              fill="none"
            >
              <line y1="0.75" x2="155" y2="0.75" stroke="#35383F" />
            </svg>
          </div>

          <div className="flex flex-col items-center justify-center">
            <Link href="/login/pwd" className="primary-btn">
              Sign in with password
            </Link>
          </div>

          <div className="flex flex-row items-center justify-center font-light text-sm">
            Don&apos;t have an account?
            <Link className="ml-2 text-yellow-500" href="/signup">
              {' '}
              Sign up{' '}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
