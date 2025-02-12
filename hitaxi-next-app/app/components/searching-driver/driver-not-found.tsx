'use client';
import React from 'react';
import { EnableLocationIcon } from '../svgs';
import { useRouter } from 'next/navigation';
import { removeItem } from '@/app/core/utils/storage.service';

export default function DriverNotFound({ ShowModal }: { ShowModal: boolean }) {
  const router = useRouter();
  const GoHome = () => {
    router.push('/home');
    removeItem('TaxiBookingStep');
  };
  return (
    <div
      className={`fixed inset-0 bg-black transition-all ${ShowModal ? 'bg-opacity-95 visible' : 'bg-opacity-0 invisible'} z-500 flex justify-center items-center`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="driver-not-found-title"
      aria-describedby="driver-not-found-description"
    >
      <div className="bg-light rounded-2xl shadow-lg p-8 w-11/12 max-w-lg flex flex-col items-center gap-6">
        <EnableLocationIcon className="h-16 w-16 text-primary" />
        <h3 id="driver-not-found-title" className="text-2xl font-bold text-center text-primary">
          No Drivers Available
        </h3>
        <p id="driver-not-found-description" className="text-center text-gray-600 dark:text-gray-300 text-lg">
          We couldn&apos;t find a driver for your trip request. Please try again.
        </p>
        <button
          onClick={GoHome}
          className="bg-primary animate-blink-light hover:scale-105 transition-all hover:bg-primary-dark text-white font-semibold text-lg py-3 px-6 rounded-full w-full"
        >
          Go Home
        </button>
      </div>
    </div>
  );
}
