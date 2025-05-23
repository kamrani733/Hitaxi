import { useLoginGoogle } from '@/app/core/services/hooks/auth/useGoogleLogin';
import React from 'react';
import GoogleIcon from '@/public/svg/google-icon.svg';

const GoogleButton = () => {
  const { googleLogin } = useLoginGoogle();

  return (
    <div className="flex flex-col items-center justify-center">
      <button onClick={() => googleLogin()} className="default-btn">
        <GoogleIcon />
      </button>
    </div>
  );
};

export default GoogleButton;
