'use client';

import React from 'react';
import { PromoCard } from './item';
import AddPromoOptions from '@/app/config/mock/add-promo.json';

export default function Container() {

  return (
    <div className="flex flex-col gap-5">
      {AddPromoOptions.map((item, index) => (
        <PromoCard
          key={index}
          id={index}
          {...item}
        />
      ))}
    </div>
  );
}
