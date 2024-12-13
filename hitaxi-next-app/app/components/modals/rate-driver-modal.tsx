'use client';

import React, { useState } from 'react';
import { StarIcon } from '../svgs';
import Image from 'next/image';

type Driver = {
  name: string;
  vehicle: string;
  starNumber: string;
  plateNumber: string;
  id: string;
  img: string;
};

type RateDriverModalPrip = {
  Driver: Driver;
  onSubmit: () => void;
};

export default function RateDriverModal({
  Driver,
  onSubmit,
}: RateDriverModalPrip) {
  const [rating, setRating] = useState(0);

  const handleStarClick = (stars: number) => {
    setRating(stars);
  };

  // Unified handler for both Cancel and Submit buttons
  const handleSubmit = (action: 'cancel' | 'submit') => {
    if (action === 'submit') {
      console.log('User submitted their rating:', rating);
    } else if (action === 'cancel') {
      console.log('User canceled the mood submission.');
    }
    onSubmit(); // Pass the selected mood on submit
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="max-w-screen-sm bottom-0 rounded-t-3xl gap-1 w-full fixed flex flex-col justify-center rounded-md dark:bg-dark2 bg-light2 px-4 z-100">
        <div className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer" />

        {/* Card Header */}
        <div className="w-full p-2 pt-4 flex justify-center items-center">
          <p className="text-left font-bold">Rate Driver</p>
          <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />
        </div>
        <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />

        {/* Driver Info */}
        <section className="flex items-center p-2 justify-between">
          <div className="flex items-center justify-start gap-4">
            <Image
              alt="driver image"
              src={Driver.img}
              className="rounded-full"
              height={40}
              width={40}
            />
            <div className="flex flex-col justify-start">
              <p className="font-bold">{Driver.name}</p>
              <p className="text-sm text-dark7">{Driver.vehicle}</p>
            </div>
          </div>
          <div className="flex flex-col items-end font-light text-sm gap-2">
            <span className="flex items-center gap-2">
              <StarIcon /> {Driver.starNumber}
            </span>
            <p>{Driver.plateNumber}</p>
          </div>
        </section>
        <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />

        {/* Rating Section */}
        <p className="font-bold text-lg p-3 text-center text-dark1 dark:text-light1">
          How is your Driver?
        </p>
        <p className="text-dark8 text-small text-center">
          Please rate your driver...
        </p>
        <div className="flex justify-center gap-2 my-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => handleStarClick(star)}
              className={`text-3xl ${
                rating >= star ? 'text-yellow-500' : 'text-gray-400'
              }`}
            >
              ★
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
            Cancel
          </button>
          <button
            onClick={() => handleSubmit('submit')}
            className="w-1/2 h-14 font-bold bg-primary text-dark3 rounded-full"
          >
            Submit
          </button>
        </section>
      </div>
    </div>
  );
}
