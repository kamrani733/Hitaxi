'use client';
import React from 'react';
import { EnableLocationIcon } from '../svgs';

type DriverNotFoundProps = {
  onRetry: () => void;
};

export default function DriverNotFound({ onRetry }: DriverNotFoundProps) {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="driver-not-found-title"
      aria-describedby="driver-not-found-description"
    >
      <div className="bg-light rounded-2xl shadow-lg p-8 w-11/12 max-w-lg flex flex-col items-center gap-6">
        <EnableLocationIcon className="h-16 w-16 text-primary" />
        <h3
          id="driver-not-found-title"
          className="text-2xl font-bold text-center text-primary"
        >
          No Drivers Available
        </h3>
        <p
          id="driver-not-found-description"
          className="text-center text-gray-600 dark:text-gray-300 text-lg"
        >
          We couldn&apos;t find a driver for your trip request. Please try
          again.
        </p>
        <button
          onClick={onRetry}
          className="bg-primary hover:bg-primary-dark text-white font-semibold text-lg py-3 px-6 rounded-full w-full"
        >
          Retry
        </button>
      </div>
    </div>
  );
}
