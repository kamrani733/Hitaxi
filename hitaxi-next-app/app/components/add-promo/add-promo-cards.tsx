'use client';

import React, { useState } from 'react';
import AddPromoOptions from '@/app/config/mock/add-promo.json';
import { PromoCard } from '../items/promo-item';
import { useRouter } from 'next/navigation';
import CustomBT from '../common/Button/Custom-BT';

export default function AddPromoCards() {
  const router = useRouter();

  // Use separate states for title, description, and img
  const [promo, setPromo] = useState({
    title: '',
    description: '',
    img: '',
    id: '',
  });

  const handlePromoselection = () => {
    // Ensure promo is valid (non-empty)
    if (promo.title && promo.description && promo.img) {
      console.log('promo', promo);
      router.push(
        `/select-car?promoTitle=${promo.title}&promoDescription=${promo.description}&promoImg=${promo.img}&promoId=${promo.id}`
      );
    } else {
      console.log('Promo not selected properly');
    }
  };

  const handleSelectPromo = (
    title: string,
    description: string,
    img: string,
    id: string
  ) => {
    // Update the state with the selected promo
    setPromo({ title, description, img, id });
  };

  return (
    <div className="flex flex-col gap-5">
      {AddPromoOptions.map((item) => (
        <PromoCard
          key={item.id}
          {...item}
          handleSelectPromo={handleSelectPromo} // Pass handleSelectPromo with arguments
        />
      ))}
      <CustomBT title="Apply Promo" onclick={handlePromoselection} />
    </div>
  );
}
