import React from 'react';

import { useLoginGoogle } from '@/app/core/services/hooks/auth/useGoogleLogin';
import GoogleIcon from '@/public/svg/google-icon.svg';
import { useTranslation } from 'react-i18next';

const GoogleButton = () => {
  const { googleLogin } = useLoginGoogle();
  const { t } = useTranslation(['auth']);

  return (
    <div className="flex flex-col items-center justify-center ">
      <button onClick={() => googleLogin()} className="default-btn">
        <GoogleIcon className="mr-3" /> {t('socialLogin.google')}
      </button>
    </div>
  );
};

export default GoogleButton;
