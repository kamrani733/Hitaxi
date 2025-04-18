'use client';

import { PaymentMethodOptions } from '@/app/core/constants/payment-method-options';
import React from 'react';
import { PaymentMethodCard } from './item';
import CustomBT from '../../common/Button/Custom-BT';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

export default function Container() {
  const router = useRouter();
  const { t } = useTranslation('home');

  const nvigateToPayment = () => {
    router.push('/searching-driver');
  };

  return (
    <>
      <div className="flex flex-col gap-5">
        {PaymentMethodOptions.map((item, index) => (
          <PaymentMethodCard
            title={item.title}
            status={item.status}
            img={item.img}
            key={index}
            value={item.value}
            id={index}
          />
        ))}
      </div>
      <CustomBT title={t('Continue')} onclick={nvigateToPayment} />
    </>
  );
}
