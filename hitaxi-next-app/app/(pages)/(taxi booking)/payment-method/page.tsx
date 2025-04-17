'use client';

import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/taxi-booking/payment-method/container';
import { useTranslation } from 'react-i18next';

export default function Page() {
  const { t } = useTranslation('home');
  
  return (
    <div className="flex flex-col gap-[24px] px-5 mb-5">
      <Navbar title={t('Payment Methods')} titleClassName="mt-1" hasChildNode />
      <span>{t('Select the payment method you want to use.')}</span>
      <Container />
    </div>
  );
}
