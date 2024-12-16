'use client';

import React, { useEffect, useState } from 'react';
import SelectCarOptions from '@/app/config/mock/select-car.json';
import { SelectCarCard } from '../items/select-car-item';
import PromoCodeInput from '../forms/promo-code-input';
import AddIcon from '@/public/svg/car/add.svg';
import { useRouter } from 'next/navigation';
import AddPromoOptions from '@/app/config/mock/add-promo.json';
import { PromoCard } from '../items/promo-item';

type PromoType = {
  id: string;
  title: string;
  description: string;
  img: string;
};

export default function SelectCarCards() {
  const router = useRouter();
  const [promoCode, setPromoCode] = useState<string>('');
  const [selectedPromos, setSelectedPromos] = useState<PromoType[]>([]);
  const [showPromoContainer, setShowPromoContainer] = useState(false);

  useEffect(() => {
    // Get the query params from the URL when the component mounts
    const queryParams = new URLSearchParams(window.location.search);
    const promoTitle = queryParams.get('promoTitle');
    const promoDescription = queryParams.get('promoDescription');
    const promoImg = queryParams.get('promoImg');
    const promoId = queryParams.get('promoId');

    if (promoTitle && promoDescription && promoImg && promoId) {
      setSelectedPromos((prevSelectedPromos) => {
        const promoExists = prevSelectedPromos.some(
          (promo) => promo.title === promoTitle
        );
        if (!promoExists) {
          return [
            ...prevSelectedPromos,
            {
              title: promoTitle,
              description: promoDescription,
              img: promoImg,
              id: promoId,
            },
          ];
        }
        return prevSelectedPromos;
      });
    }
  }, []); // The empty dependency array ensures this effect runs only once.

  const handleSelectPromoCar = (
    title: string,
    description: string,
    img: string,
    id: string
  ) => {
    setSelectedPromos((prevSelectedPromos) => [
      ...prevSelectedPromos,
      { title, description, img, id },
    ]);
    setShowPromoContainer(false);
  };

  const handleRemovePromo = (index: number) => {
    setSelectedPromos((prevSelectedPromos) =>
      prevSelectedPromos.filter((_, i) => i !== index)
    );
  };

  const togglePromoContainer = () => {
    setShowPromoContainer((prev) => !prev);
  };

  return (
    <div className="flex flex-col gap-5">
      {showPromoContainer ? (
        <div className="flex flex-col gap-5">
          {AddPromoOptions.map((item) => (
            <PromoCard
              key={item.id}
              {...item}
              handleSelectPromo={handleSelectPromoCar}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {SelectCarOptions.map((item, index) => (
            <SelectCarCard key={index} id={index} {...item} />
          ))}
        </div>
      )}

      <hr className="my-2" />
      <p>Promo Code</p>
      <div className="flex justify-between items-start">
        <div className="flex flex-wrap gap-2">
          {selectedPromos.map((promo, index) => (
            <div
              key={promo.id}
              className="flex items-center bg-primary p-2 rounded-full mb-2"
            >
              <PromoCodeInput
                className="w-[130px]"
                value={promo.title}
                handleInputChange={(value: string) => setPromoCode(value)}
              />
              <button
                className="text-dark2 font-bold text-[8px] rounded-[5px] border px-1 py-[1px] border-dark2"
                onClick={() => handleRemovePromo(index)}
                aria-label={`Remove promo ${promo.title}`}
              >
                X
              </button>
            </div>
          ))}
        </div>

        <button onClick={togglePromoContainer} aria-label="Add promo">
          <AddIcon className="mr-2" />
        </button>
      </div>
    </div>
  );
}
