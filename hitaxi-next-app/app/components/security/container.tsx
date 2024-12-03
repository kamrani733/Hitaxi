'use client';

import { useTranslation } from 'react-i18next';
import NotificationToggle from '../profile/notification-toggle';
import { AuthBT } from './auth-bt';

// icon
import MorePath from '@/public/svg/security/more-path.svg';

export default function Container() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-[36px] mt-[24px] text-gray-800 dark:text-white">
      <div className="h-[25px] w-full flex items-center justify-between">
        <h1 className="text-[18px] cursor-default">{t('Remember me')}</h1>
        <NotificationToggle initialState={true} />
      </div>
      <div className="h-[25px] w-full flex items-center justify-between">
        <h1 className="text-[18px] cursor-default">{t('Face ID')}</h1>
        <NotificationToggle initialState={false} />
      </div>
      <div className="h-[25px] w-full flex items-center justify-between">
        <h1 className="text-[18px] cursor-default">{t('Biometric ID')}</h1>
        <NotificationToggle initialState={true} />
      </div>
      <div className="h-[25px] w-full flex items-center justify-between hover:scale-[1.01] transition-all cursor-pointer">
        <h1 className="text-[18px]">{t('Google Authenticator')}</h1>
        <MorePath />
      </div>
      <AuthBT title={t('Change PIN')} />
      <AuthBT title={t('Change Password')} />
    </div>
  );
}
