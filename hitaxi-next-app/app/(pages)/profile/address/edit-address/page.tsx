'use client';

import { useTranslation } from 'react-i18next';
import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/address/edit-address/container';

export default function Page(): JSX.Element {
  const { t } = useTranslation('profile');
  
  return (
    <>
      <Navbar title={t('Edit Address')} titleClassName="mt-1" hasChildNode moreOptionEnable rootRouter="/profile/address" />

      <Container />
    </>
  );
}
