'use client';

import { PaymentMethodOptions } from '@/app/core/constants/payment-method-options';
import React from 'react';
import { PaymentMethodCard } from './item';

export default function Container() {
  return (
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
  );
}
