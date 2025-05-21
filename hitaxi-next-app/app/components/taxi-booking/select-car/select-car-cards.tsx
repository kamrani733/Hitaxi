/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { useEffect, useState } from 'react';
import SelectCarOptions from '@/app/config/mock/select-car.json';
import { SelectCarCard } from '../../items/select-car-item';
import AddIcon from '@/public/svg/car/add.svg';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

// redux
import { useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store';
import { useDispatch } from 'react-redux';
import {
  DeletePromo,
  ResetTripStates,
  SetAllInformations,
  SetCarType,
  SetTripCost,
} from '@/app/lib/features/TripSlice';
import toast from 'react-hot-toast';
import CustomBT from '../../common/Button/Custom-BT';
import { useGetTripPrices } from '@/app/core/services/hooks/trip/useGetTripPrices';
import { getItemGeneric, removeItem, setItem } from '@/app/core/utils/storage.service';
import Navbar from '../../layout/navbar';

export default function SelectCarCards() {
  const { t } = useTranslation('home');
  const router = useRouter();
  const dispatch = useDispatch();
  const SavedPromos = useSelector((state: RootState) => state.TripInformations.promos);
  const SelectedCarType = useSelector((state: RootState) => state.TripInformations.carType);
  const AllStore = useSelector((state: RootState) => state.TripInformations);
  const TripId = useSelector((state: RootState) => state.TripInformations.PendingTripResponseObj.id);
  const [selectedCarType, setselectedCarType] = useState<number>(Number(SelectedCarType));
  const { mutate: GetPrices, data: PricesData, isPending } = useGetTripPrices();
  const [selectedCost, setSelectedCost] = useState<number>(0);

  const handleDeletePromo = (id: string, off: number) => {
    dispatch(DeletePromo(id));
    toast.success(t('Discount {{off}}% Off Deleted', { off }));
  };

  const handleContinue = () => {
    dispatch(SetCarType(selectedCarType));
    dispatch(SetTripCost(selectedCost));
    router.push('payment-method');

    // save step
    setItem('TaxiBookingStep', { step: 'select-payment', information: AllStore });
  };

  useEffect(() => {
    if (TripId == undefined) {
      const currentStep = getItemGeneric('TaxiBookingStep');
      if (currentStep) {
        dispatch(SetAllInformations(JSON.parse(currentStep).information));
      }
    }
  }, []);

  useEffect(() => {
    if (TripId) {
      GetPrices(TripId);
    }
  }, [TripId]);

  useEffect(() => {
    if (PricesData) {
      setSelectedCost(PricesData.standard);

      // save step :
      setItem('TaxiBookingStep', { step: 'select-car', information: AllStore });
    }
  }, [PricesData]);

  return (
    <>
      <Navbar
        title={t('Select Car')}
        titleClassName="mt-1"
        hasChildNode
        optionalFuctionality={() => {
          removeItem('TaxiBookingStep');
          dispatch(ResetTripStates());
        }}
        rootRouter="/home"
      />
      <p>{t('Select the vehicle category you want to ride.')}</p>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-5">
          {SelectCarOptions.map((car, index) => (
            <SelectCarCard
              key={index}
              id={index}
              set={setselectedCarType}
              selectedCarType={selectedCarType}
              setSelectedCost={setSelectedCost}
              prices={PricesData}
              {...car}
              title={t(car.title) as 'Standard' | 'Comfort' | 'Business' | 'Minibus'}
            />
          ))}
        </div>

        <hr className="my-2" />
        <p>{t('Promo Code')}</p>
        <div className="flex justify-between items-start">
          <div className="flex flex-wrap gap-2">
            {SavedPromos.map((promo, index) => (
              <div key={promo.id} className="flex gap-2 items-center bg-primary py-2 px-4 rounded-full mb-2">
                <h3 className="text-dark4">{t('Discount Off Format', { off: promo.offPercentage })}</h3>
                <button
                  className=" font-bold text-[8px] rounded-full border text-dark3 px-1 py-[1px] border-dark2"
                  onClick={() => {
                    handleDeletePromo(promo.id, promo.offPercentage);
                  }}
                >
                  X
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              router.push('add-promo');
            }}
            aria-label={t('Add promo')}
          >
            <AddIcon className="mr-2" />
          </button>
        </div>

        <CustomBT title={t('Continue')} onclick={handleContinue} />
      </div>
    </>
  );
}
