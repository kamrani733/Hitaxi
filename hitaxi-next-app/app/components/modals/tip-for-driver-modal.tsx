'use client';

import React, { useState, useEffect } from 'react';
import { StarIcon } from '../svgs';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { removeItem } from '@/app/core/utils/storage.service';
import { useDispatch } from 'react-redux';
import { ResetTripStates } from '@/app/lib/features/TripSlice';
import { DriverProfile } from '@/app/core/types/Driver.type';
import { useTranslation } from 'react-i18next';

type TipForDriverModalProp = {
  Driver: DriverProfile;
  startNumber: number;
  onSubmit: () => void;
};

export default function TipForDriverModal({ Driver, startNumber, onSubmit }: TipForDriverModalProp) {
  const { t } = useTranslation(['auth']);
  const [isClient, setIsClient] = useState(false);
  const [tip, setTip] = useState(2); // Change this line to set the default tip
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSubmit = (action: 'cancel' | 'submit') => {
    if (action === 'submit') {
      console.log('Rating:', tip);
    } else if (action === 'cancel') {
      console.log('User canceled the mood submission.');
      setTip(0);
    }

    // reset redux store and clearing storage
    removeItem('TaxiBookingStep');
    dispatch(ResetTripStates());

    router.push('/home');
    onSubmit(); // Pass the selected mood on submit
  };

  const handleStarClick = (stars: number) => {
    setTip(stars);
  };

  return (
    <div className="max-w-screen-sm bottom-0 rounded-t-3xl z-50 gap-1 w-full fixed flex flex-col justify-center rounded-md dark:bg-dark2 bg-light2 px-4 z-100">
      <div className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer" />

      {/* Card Header */}
      <div className="w-full p-2 pt-4 flex justify-center items-center">
        <p className="text-left font-bold">{isClient ? t('modals.tipForDriver.rateDriver') : "Rate Driver"}</p>
        <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />
      </div>
      <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />

      {/* Driver Info */}
      <section className="flex items-center p-2 justify-between">
        <div className="flex items-center justify-start gap-4">
          {Driver.profileImageUrl ? (
            <Image alt="driver image" src={Driver.profileImageUrl} className="rounded-full" height={40} width={40} />
          ) : (
            <div className="rounded-full bg-gray-300 h-10 w-10 flex items-center justify-center">
              <span className="text-sm text-gray-600">No Image</span>
            </div>
          )}{' '}
          <div className="flex flex-col justify-start">
            <p className="font-bold">{Driver.userName}</p>
            <p className="text-sm text-dark7">{Driver.carModel}</p>
          </div>
        </div>
        <div className="flex flex-col items-end font-light text-sm gap-2">
          <span className="flex items-center gap-2">
            <StarIcon /> {Driver.rating}
          </span>
          <p>{Driver.plateNum}</p>
        </div>
      </section>
      <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />

      {/* Rating Section */}
      <p className="font-bold text-lg p-3 text-center text-dark1 dark:text-light1">
        {isClient ? t('modals.tipForDriver.wowStar', { stars: startNumber }) : `Wow ${startNumber} Star!`}
      </p>
      <p className="text-dark8 text-small text-center">
        {isClient ? t('modals.tipForDriver.addTip', { name: Driver.userName }) : `Do you want to add an additional tip for ${Driver.userName}?`}
      </p>
      <div className="flex justify-center gap-2 my-2">
        {[2, 4, 6, 8].map((selectedTip) => (
          <button
            key={selectedTip}
            onClick={() => handleStarClick(selectedTip)}
            className={`text-lg font-bold h-14 mx-2 shrink-0 px-4 border-primary border rounded-3xl ${
              tip === selectedTip ? 'text-dark3 bg-primary' : 'text-light1 bg-transparent'
            }`}
          >
            {selectedTip}₴
          </button>
        ))}
      </div>
      <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />

      {/* Action Buttons */}
      <section className="flex items-center justify-between gap-6 p-4 mb-6">
        <button
          onClick={() => handleSubmit('cancel')}
          className="w-1/2 font-bold h-14 bg-dark4 text-light1 rounded-full"
        >
          {isClient ? t('modals.tipForDriver.noThanks') : "No, Thanks!"}
        </button>
        <button
          onClick={() => handleSubmit('submit')}
          className="w-1/2 h-14 font-bold bg-primary text-dark3 rounded-full"
        >
          {isClient ? t('modals.tipForDriver.payTip') : "Pay Tip"}
        </button>
      </section>
    </div>
  );
}
