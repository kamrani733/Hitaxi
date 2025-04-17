'use client';

import { useState } from 'react';
import Navbar from '@/app/components/layout/navbar';
import Image from 'next/image';

import EmailInput from '@/app/components/forms/email-input';
import { useForgotPassword } from '@/app/core/services/hooks/auth/useForgotPassword';
import toast from 'react-hot-toast';
import { setItem } from '@/app/core/utils/storage.service';
import { useTranslation } from 'react-i18next';

export default function Container() {
  const { t } = useTranslation(['auth']);
  const [email, setEmail] = useState<string>();
  const { SendVerifyRequest } = useForgotPassword();

  const handleSubmit = () => {
    if (email) {
      setItem('Forgot_Email', email);
      SendVerifyRequest({ email: email });
    } else {
      toast.error(t('validation.required'));
    }
  };

  return (
    <div className="w-full flex flex-col flex-grow">
      <Navbar title={t('forgotPassword.title')} hasChildNode={true} />
      <div className="flex flex-col items-center space-y-5 sm:space-y-10 py-3 sm:py-6 max-w-screen-sm">
        <Image alt="Forgot_PWD" src="/img/forgot_pwd.png" height={250} width={275} />
      </div>

      <h2 className="ml-1 mb-2 mt-10">{t('forgotPassword.enterEmail')}</h2>
      <EmailInput
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
        }}
      />

      <div className="flex flex-col space-y-4 my-6"></div>
      <div className="flex flex-col">
        <button onClick={handleSubmit} className="primary-btn">
          {t('general.continue')}
        </button>
      </div>
    </div>
  );
}
