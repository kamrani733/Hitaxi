'use client';

import React, { useState } from 'react';
import { SelectCarOptions } from '@/app/core/constants/select-car-options';
import { SelectCarCard } from './item';
import PromoCodeInput from '../forms/promo-code-input';
import AddIcon from '@/public/svg/car/add.svg';

export default function Container() {
  const [promoCode, setPromoCode] = useState('');

  return (
    <>
      <div className="flex flex-col gap-5">
        {SelectCarOptions.map((item, index) => (
          <SelectCarCard
            key={index}
            id={index}
            {...item}
          />
        ))}
      </div>

      <hr className="my-2" />
      <p>Promo Code</p>
      <div className="flex items-center mb-6">
        <PromoCodeInput
          className="flex-grow mr-6"
          value={promoCode}
          handleInputChange={setPromoCode}
        />
        <AddIcon className="cursor-pointer" />
      </div>
    </>
  );
}
