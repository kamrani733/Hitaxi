'use client';

import LoaderIcon from '@/public/svg/loader.svg';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import LogoSvg from './LogoSvg';
import { useTelegram } from '@/app/components/providers/TelegramProvider';
import { useAuth } from '@/app/components/providers/AuthProvider';

export default function Splash() {
  const router = useRouter();
  const { webApp } = useTelegram();
  const { user, loginByTelegram } = useAuth();

  useEffect(() => {
    if (user) {
      router.push('/home');
    } else if (webApp) {
      loginByTelegram(webApp.initDataUnsafe.user, webApp.initDataUnsafe.hash)
        .then((user) => {
          router.push('/home');
        })
        .catch((error) => {
          router.push('/welcome');
        });
    }
  }, [router, user, webApp, loginByTelegram]);

  return (
    <div className="flex flex-col items-center justify-center flex-grow p-10">
      <div className="flex mb-20">
        <LogoSvg />
      </div>
      <div className="flex justify-center w-full">
        <LoaderIcon className="animate-spin" />
      </div>
    </div>
  );
}
