'use client';
import LoaderIcon from '@/public/svg/loader.svg';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import LogoSvg from './LogoSvg';
import { useTelegram } from '@/app/components/providers/TelegramProvider';
import { useAuth } from '@/app/components/providers/AuthProvider';
import { useTranslation } from 'react-i18next';

export default function Splash() {
  const router = useRouter();
  const { webApp } = useTelegram();
  const { user, loginByTelegram } = useAuth();
  const [isThemeLoaded, setIsThemeLoaded] = useState(false);
  const { t } = useTranslation('onboarding');

  useEffect(() => {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.classList.add(theme);
    setIsThemeLoaded(true);  
  }, []);

  useEffect(() => {
    if (!isThemeLoaded) return; 

    const redirectTimeout = setTimeout(() => {
      router.push('/welcome');
    }, 10000); 

    if (user) {
      clearTimeout(redirectTimeout);
      router.push('/home');
    } else if (webApp) {
      loginByTelegram(webApp.initDataUnsafe.user, webApp.initDataUnsafe.hash)
        .then(() => {
          clearTimeout(redirectTimeout);
          router.push('/home');
        })
        .catch(() => {
          clearTimeout(redirectTimeout);
          router.push('/welcome');
        });
    }

    return () => clearTimeout(redirectTimeout); 
  }, [router, user, webApp, loginByTelegram, isThemeLoaded]);

  if (!isThemeLoaded) {
    return null; 
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen p-10 dark:bg-dark1" aria-label={t('Loading screen')}> 
      <div className="flex mb-20">
        <LogoSvg />
      </div>
      <div className="flex justify-center w-full">
        <LoaderIcon className="animate-spin" aria-label={t('Loading indicator')} />
      </div>
    </div>
  );
}