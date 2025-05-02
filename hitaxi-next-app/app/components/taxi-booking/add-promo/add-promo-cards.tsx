'use client';

import React, { useState } from 'react';
import { PromoCard } from '../../items/promo-item';
import { useRouter } from 'next/navigation';
import CustomBT from '../../common/Button/Custom-BT';
import { useGetPromo } from '@/app/core/services/hooks/trip/useGetPromo';
import { PromoType } from '@/app/core/types/promos.type';
import { Spinner } from '@heroui/react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store';
import { AddPromos } from '@/app/lib/features/TripSlice';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { PROMO_SELECTION_TYPE } from '@/app/config/config';

export default function AddPromoCards() {
  const { t } = useTranslation('home');
  const router = useRouter();
  const dispatch = useDispatch();
  const { Promos, isLoading } = useGetPromo();

  const [selectedPromo, setSelectedPromo] = useState<PromoType | null>();
  const SavedPromos = useSelector((state: RootState) => state.TripInformations.promos);

  const handlePromoselection = () => {
    const AddingProcess = () => {
      dispatch(AddPromos(selectedPromo));
      router.push('/select-car');
      toast.success(t('Promotion Added successfully'), { duration: 1500 });
    };

    const PromoTypeCondition = () => {
      if (PROMO_SELECTION_TYPE === 'single') {
        toast.error('you cannot select more than one promotion per trip');
      } else if (PROMO_SELECTION_TYPE === 'multiple') {
        const found = SavedPromos.find((obj) => obj.id === selectedPromo?.id);
        found
          ? toast.error(t('You Already Selected this Promotion'), {
              duration: 3000,
            })
          : AddingProcess();
      }
    };

    if (selectedPromo) {
      if (SavedPromos.length === 0) {
        AddingProcess();
      } else {
        PromoTypeCondition();
      }
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {isLoading ? (
        <Spinner />
      ) : Promos?.data.length > 0 && Promos ? (
        <>
          {Promos.data.map((item: PromoType) => (
            <PromoCard key={item.id} PromoObj={item} handleSelectPromo={setSelectedPromo} />
          ))}
          <PromoCard
            key={'aaaaaaa'}
            PromoObj={{
              id: 'dddd',
              expireAt: 'd',
              code: 'd',
              discountType: 15,
              usageCount: 10,
              maxUsage: 1,
              status: 1,
              offPercentage: 11,
            }}
            handleSelectPromo={setSelectedPromo}
          />
          <CustomBT title={t('Apply Promo')} onclick={handlePromoselection} />
        </>
      ) : (
        <h1 className="text-[26px] text-center mt-10">{t('You Dont Have Any Available Promotion')}</h1>
      )}
    </div>
  );
}
