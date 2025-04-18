'use client';

import { useTranslation } from 'react-i18next';
import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/notification-setting/container';

export default function Page() {
  const { t } = useTranslation('profile');
  
  return (
    <>
      <Navbar title={t('Notification')} titleClassName="mt-1" hasChildNode />
      <Container />
    </>
  );
}
