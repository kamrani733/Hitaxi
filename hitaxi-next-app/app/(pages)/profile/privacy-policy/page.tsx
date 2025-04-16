'use client';

import { useTranslation } from 'react-i18next';
import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/privacy/container';

export default function Page() {
  const { t } = useTranslation('profile');
  
  return (
    <div className="px-4">
      <Navbar title={t('Privacy Policy')} titleClassName="mt-1" hasChildNode />
      <Container />
    </div>
  );
}
