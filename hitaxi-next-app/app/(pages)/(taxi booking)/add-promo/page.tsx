'use client';

import AddPromoCards from '@/app/components/taxi-booking/add-promo/add-promo-cards';
import Navbar from '@/app/components/layout/navbar';
import { useTranslation } from 'react-i18next';

export default function Page() {
  const { t } = useTranslation('home');
  
  return (
    <div className="flex flex-col px-5 mb-5">
      <Navbar title={t('Add Promo')} titleClassName="mt-1" hasChildNode />
      <AddPromoCards />
    </div>
  );
}
