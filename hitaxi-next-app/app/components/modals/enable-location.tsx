'use client';
import React from 'react';
import { EnableLocationIcon } from '../svgs';
import { useTranslation } from 'react-i18next';

type EnableLocationModalProps = {
  isOpen: boolean;
  onEnableLocation: () => void;
  onNotNow: () => void;
};

export default function EnableLocationModal({
  isOpen,
  onEnableLocation,
  onNotNow,
}: EnableLocationModalProps) {
  const { t } = useTranslation('home');
  if (!isOpen) return null; // Early return for better readability and performance.

  return (
    <div
      className="fixed inset-0 bg-dark1 bg-opacity-70 z-500 flex justify-center items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enable-location-title"
      aria-describedby="enable-location-description"
    >
      <div className="dark:bg-dark2 bg-light2 p-8 w-11/12 max-w-lg gap-4 shadow-lg rounded-2xl h-auto flex flex-col justify-between items-center">
        <EnableLocationIcon className="h-16 w-16" />
        <h3
          id="enable-location-title"
          className="text-primary font-bold text-2xl text-center"
        >
          {t('Enable Location')}
        </h3>
        <p
          id="enable-location-description"
          className="text-lg dark:text-dark8 text-light8 text-center"
        >
          {t('We need access to your location to be able to use this service.')}
        </p>
        <div className="w-full flex flex-col gap-3">
          <button
            onClick={onEnableLocation}
            className="bg-primary text-lg text-dark1 font-bold py-4 px-4 rounded-full w-full"
          >
            {t('Enable Location')}
          </button>
          <button
            onClick={onNotNow}
            className="bg-dark3 text-lg text-light2 font-bold py-4 px-4 rounded-full w-full"
          >
            {t('Not Now')}
          </button>
        </div>
      </div>
    </div>
  );
}
