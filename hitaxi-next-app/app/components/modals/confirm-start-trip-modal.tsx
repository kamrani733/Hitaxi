'use client';
import React from 'react';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';

type ConfirmStartTripModalProps = {
  handleConfirm: () => void;
  handleCancel: () => void;
  isConfirmCaseStartingTrip: boolean;
};

export default function ConfirmStartTripModal({
  isConfirmCaseStartingTrip,
  handleConfirm,
  handleCancel,
}: ConfirmStartTripModalProps) {
  const { t } = useTranslation('home');
  
  return (
    <div
      className="fixed inset-0 bg-dark1 bg-opacity-70 z-50 flex justify-center items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-start-trip-title"
      aria-describedby="confirm-start-trip-description"
    >
      <div className="dark:bg-dark2 bg-light2 p-8 w-11/12 max-w-lg gap-4 shadow-lg rounded-2xl flex flex-col justify-between items-center">
        <Image alt="Confirmation" src="svg/trip/trip-completed.svg" width={120} height={120} />
        <h3 id="confirm-start-trip-title" className="text-primary text-xl text-center">
          {isConfirmCaseStartingTrip ? t('Confirm Trip Start') : t('Confirm Trip Finished')}
        </h3>
        <p id="confirm-start-trip-description" className="text-md dark:text-dark8 text-light8 text-center mb-4">
          {isConfirmCaseStartingTrip
            ? t('Please confirm that the passenger has boarded and you are ready to begin the trip.')
            : t('Please confirm that the trip has been completed and you are ready to end the trip.')}
        </p>
        <div className="w-[80%] flex flex-col gap-3">
          <button
            onClick={handleConfirm}
            className="bg-primary text-lg text-dark1 font-bold py-4 px-4 rounded-full w-full"
          >
            {isConfirmCaseStartingTrip ? t('Start Trip') : t('Finish Trip')}
          </button>
          <button
            onClick={handleCancel}
            className="bg-gray-500 text-lg text-white font-bold py-4 px-4 rounded-full w-full"
          >
            {t('Cancel')}
          </button>
        </div>
      </div>
    </div>
  );
}
