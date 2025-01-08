'use client';

import React, { useEffect, useState } from 'react';
import AddPromoOptions from '@/app/config/mock/add-promo.json';
import { PromoCard } from '../items/promo-item';
import { useRouter } from 'next/navigation';
import CustomBT from '../common/Button/Custom-BT';
import { useGetPromo } from '@/app/hooks/useGetPromo';
import { PromoType } from '@/app/core/types/promos.type';
import { Spinner } from '@nextui-org/react';
import { useDispatch } from 'react-redux';
import { AddPromos } from '@/app/lib/features/Tripslice';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store';

export default function AddPromoCards() {
  const router = useRouter();
  const dispatch = useDispatch();
  const promos = useSelector(
    (state: RootState) => state.TripInformations.promos
  );

  useEffect(() => {
    console.log(promos);
  }, []);

  const { Promos, isLoading } = useGetPromo();
  const [promo, setPromo] = useState<PromoType>();

  const handlePromoselection = () => {
    console.log(promo);
    //dispatch(AddPromos(promo));
  };
  const handleSkip = () => {
    router.push('/select-car');
  };

  return (
    <div className="flex flex-col gap-5">
      {isLoading ? (
        <Spinner />
      ) : Promos?.data.length > 0 && Promos ? (
        <>
          {Promos.data.map((item: PromoType) => (
            <PromoCard
              key={item.id}
              PromoObj={item}
              handleSelectPromo={setPromo}
            />
          ))}
          <CustomBT title="Apply Promo" onclick={handlePromoselection} />
        </>
      ) : (
        <h1 className="text-[26px] text-center mt-10">
          You Dont Have Any Available Promotion
        </h1>
      )}
      <CustomBT className="mt-[0px]" title="Skip" onclick={handleSkip} />
    </div>
  );
}
