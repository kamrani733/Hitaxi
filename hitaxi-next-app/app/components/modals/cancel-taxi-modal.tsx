'use client';
import React from 'react';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';

type CancelTaxiModalProps = {
  handleSubmit: () => void;
};

export default function CancelTaxiModal({
  handleSubmit,
}: CancelTaxiModalProps) {
  const { t } = useTranslation('home');
  
  return (
    <div
      className="fixed inset-0 bg-dark1 bg-opacity-70 z-50 flex justify-center items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enable-location-title"
      aria-describedby="enable-location-description"
    >
      <div className="dark:bg-dark2 bg-light2 p-8 w-11/12 max-w-lg gap-4 shadow-lg rounded-2xl flex flex-col justify-between items-center">
        <Image alt="" src="/img/moods/07.png" width={120} height={120} />
        <h3
          id="enable-location-title"
          className="text-primary text-xl text-center"
        >
          {t("We're so sad about")} <br /> {t("your cancellation")}
        </h3>
        <p
          id="enable-location-description"
          className="text-md dark:text-dark8 text-light8 text-center mb-4"
        >
          {t("We will continue to improve our")} <br /> {t("service & satisfy you on the next trip.")}
        </p>
        <div className="w-[80%] flex flex-col gap-3">
          <button
            onClick={handleSubmit}
            className="bg-primary text-lg text-dark1 font-bold py-4 px-4 rounded-full w-full"
          >
            {t("OK")}
          </button>
        </div>
      </div>
    </div>
  );
}
