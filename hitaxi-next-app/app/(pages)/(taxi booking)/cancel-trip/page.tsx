'use client';

import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/taxi-booking/cancel-trip/container';
import { useTranslation } from 'react-i18next';

export default function Page() {
  const { t } = useTranslation('home');
  
  return (
    <div className="flex flex-col gap-[24px] px-5 mb-5">
      <Navbar title={t('Cancel Trip')} titleClassName="mt-1" hasChildNode />
      <Container />
    </div>
  );
}
