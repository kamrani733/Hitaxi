'use client';

import { useIsEmailVerified, useVerifyEmail } from '@/app/core/services/hooks/auth/useEmailVerification';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';

export function EmailVerificationBanner() {
  const { User: user } = useGetUser();
  const { data: isVerified } = useIsEmailVerified(user?.email);
  const { mutate: verifyEmail, isPending } = useVerifyEmail();
  const [showBanner, setShowBanner] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation('home');

  useEffect(() => {
    if (user && isVerified?.emailVerified === false) {
      const dismissed = sessionStorage.getItem('dismissedEmailBanner');
      if (!dismissed) setShowBanner(true);
    }
  }, [user, isVerified]);

  const handleDismiss = () => {
    setShowBanner(false);
    sessionStorage.setItem('dismissedEmailBanner', 'true');
  };

  const handleVerify = () => {
    if (user?.email && !isLoading) {
      setIsLoading(true);
      toast.loading(t('Sending verification email...'), { id: 'email-toast' });

      verifyEmail({ email: user.email });
    }
  };

  if (!showBanner || !user) return null;

  return (
    <div className="bg-primary z-[9999] text-dark1 p-4 text-center flex max-w-screen-sm self-center justify-between items-center top-0 w-full absolute">
      <span className="flex-1">{t('Your email is not verified. Please check your inbox.')}</span>
      <div className="flex gap-2">
        <button
          onClick={handleVerify}
          className="px-3 py-1 bg-blue-500 text-light1 rounded hover:bg-blue-600 disabled:opacity-50"
          disabled={isLoading}
        >
          {isLoading ? t('Sending...') : t('Resend Email')}
        </button>
        <button onClick={handleDismiss} className="px-3 py-1 bg-gray-500 text-light1 rounded hover:bg-gray-600">
          {t('Dismiss')}
        </button>
      </div>
    </div>
  );
}
