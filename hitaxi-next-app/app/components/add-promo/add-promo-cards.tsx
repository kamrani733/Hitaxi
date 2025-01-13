'use client';

import React, { useEffect, useState } from 'react';
import { PromoCard } from '../items/promo-item';
import { useRouter } from 'next/navigation';
import CustomBT from '../common/Button/Custom-BT';
import { useGetPromo } from '@/app/hooks/useGetPromo';
import { PromoType } from '@/app/core/types/promos.type';
import { Spinner } from '@nextui-org/react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store';
import { AddPromos } from '@/app/lib/features/TripSlice';
import toast from 'react-hot-toast';

export default function AddPromoCards() {
  const router = useRouter();
  const dispatch = useDispatch();
  const SavedPromos = useSelector(
    (state: RootState) => state.TripInformations.promos
  );
  const { Promos, isLoading } = useGetPromo();
  const [selectedPromo, setSelectedPromo] = useState<PromoType | null>();

  const handlePromoselection = () => {
    const AddingProcess = () => {
      dispatch(AddPromos(selectedPromo));
      router.push('/select-car');
      toast.success('Promotion Added sucessfully', { duration: 1500 });
    };

    if (selectedPromo) {
      if (SavedPromos.length === 0) {
        AddingProcess();
      } else {
        const found = SavedPromos.find((obj) => obj.id === selectedPromo?.id);
        found
          ? toast.error('You Already Selected this Promotion', {
              duration: 3000,
            })
          : AddingProcess();
      }
    }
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
              handleSelectPromo={setSelectedPromo}
            />
          ))}
          <CustomBT title="Apply Promo" onclick={handlePromoselection} />
        </>
      ) : (
        <h1 className="text-[26px] text-center mt-10">
          You Dont Have Any Available Promotion
        </h1>
      )}
      <CustomBT style={{ marginTop: 0 }} title="Next" onclick={handleSkip} />
    </div>
  );
}
