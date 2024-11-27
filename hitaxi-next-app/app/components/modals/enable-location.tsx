'use client';
import React from 'react';
import { EnableLocationIcon } from '../svgs';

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
  return (
    isOpen && (
      <div className="fixed bg-dark1 w-full bg-opacity-70 h-screen max-w-screen-sm flex justify-between z-50 items-center content-center">
        <div className="dark:bg-dark2  bg-light2 p-8 w-full mx-8 gap-4 shadow-lg rounded-2xl h-3/4 flex flex-col justify-between items-center">
          <EnableLocationIcon className="h-45 w-45" />
          <h3 className="text-primary font-bold text-[24px]">
            Enable Location
          </h3>
          <p className="text-[16px] dark:text-dark8 text-light8 text-center">
            We need access to your location to be
            <br /> able to use this service.
          </p>
          <div className="w-full flex flex-col gap-3">
            <button
              onClick={onEnableLocation}
              className="bg-primary text-[16px] text-dark1 font-bold py-5 px-4 rounded-full w-full"
            >
              Enable Location
            </button>
            <button
              onClick={onNotNow}
              className="bg-dark3 text-[16px] text-light2 font-bold py-5 px-4 rounded-full w-full"
            >
              Not Now
            </button>
          </div>
        </div>
      </div>
    )
  );
}
