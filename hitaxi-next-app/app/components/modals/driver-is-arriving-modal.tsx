'use client';

import React, { useEffect, useState } from 'react';
import {
  CallIcon,
  CancelIcon,
  DestinationIcon,
  OriginIcon,
  StarIcon,
  TripChatIcon,
} from '../svgs';
import Image from 'next/image';

type Driver = {
  name: string;
  vehicle: string;
  starNumber: string;
  plateNumber: string;
  id: string;
  img: string;
};

type DriverIsArrivingModalProp = {
  remainingTime: number;
  Driver: Driver;
};

export default function DriverIsArrivingModal({
  remainingTime,
  Driver,
}: DriverIsArrivingModalProp) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="max-w-screen-sm bottom-0 rounded-t-3xl gap-1 w-full fixed flex flex-col justify-center rounded-md dark:bg-dark2 bg-light2 px-4 z-100">
        {' '}
        <div className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer" />
        {/* Card Header */}
        <div className="w-full py-6 flex justify-between items-center">
          <p className="text-left text-lg font-bold">Driver is Arriving...</p>
          <p className="dark:text-dark7 pr-2">{remainingTime} mins</p>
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
        {/* Trip Info */}
        <section className="flex items-center justify-center gap-4 p-6 mb-4">
          <CancelIcon>
            <button type="submit" className="w-4 h-4"></button>
          </CancelIcon>
          <TripChatIcon>
            <button type="submit" className="w-4 h-4"></button>
          </TripChatIcon>
          <CallIcon>
            <button type="submit" className="w-full h-full"></button>
          </CallIcon>
        </section>
      </div>
    </div>
  );
}
