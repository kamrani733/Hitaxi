'use client';

import React, { useEffect, useState } from 'react';
import {
  CallIcon,
  DestinationIcon,
  OriginIcon,
  StarIcon,
  TripChatIcon,
} from '../svgs';
import Image from 'next/image';

type Address = {
  name: string;
  description: string;
  lat: number;
  lng: number;
  id: string;
};

type Driver = {
  name: string;
  vehicle: string;
  starNumber: string;
  plateNumber: string;
  id: string;
  img: string;
};

type TripToDestinationModalProp = {
  FromAddress: Address;
  ToAddress: Address;
  DistanceInKm: number;
  Driver: Driver;
};

export default function TripToDestinationModal({
  FromAddress,
  ToAddress,
  DistanceInKm,
  Driver,
}: TripToDestinationModalProp) {
  const [expandTripInfo, setExpandTripInfo] = useState(true); // Correctly initialize state

  const toggleExpand = () => {
    setExpandTripInfo((prev) => !prev); // Fix toggle logic
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="max-w-screen-sm bottom-0 rounded-t-3xl gap-1 w-full fixed flex flex-col justify-center rounded-md dark:bg-dark2 bg-light2 px-4 z-100">
        {' '}
        <div
          className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer"
          onClick={toggleExpand}
        />
        {/* Card Header */}
        <div className="w-full p-2 pt-4 flex justify-between items-center">
          <p className="text-left font-bold">Trip to Destination</p>
          <p className="dark:text-dark7 pr-2">{DistanceInKm} km</p>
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
        {expandTripInfo && (
          <>
            <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />
            {/* Trip Info */}
            <div className="flex self-start justify-start items-start w-full pb-1">
              <div className="flex flex-col items-center gap-1">
                <OriginIcon />
                <span>
                  <div
                    className="text-[0.15rem] text-dark7"
                    style={{ lineHeight: '0.4rem', margin: '0' }}
                  >
                    |
                  </div>
                  <div
                    className="text-[0.25rem] text-dark7"
                    style={{ lineHeight: '0.4rem', margin: '0' }}
                  >
                    |
                  </div>
                  <div
                    className="text-[0.15rem] text-dark7"
                    style={{ lineHeight: '0.4rem', margin: '0' }}
                  >
                    |
                  </div>
                </span>
                <DestinationIcon />
              </div>
              <div className="flex flex-col w-full gap-4 ml-4 text-sm">
                <div className="flex items-center p-3 justify-between rounded-md w-full">
                  <div className="flex flex-col">
                    <h3 className="font-bold">{FromAddress.name}</h3>
                    <p className="dark:text-dark7">{FromAddress.description}</p>
                  </div>
                </div>
                <div className="flex items-center p-3 justify-between rounded-md w-full">
                  <div className="flex flex-col">
                    <h3>{ToAddress.name}</h3>
                    <p className="dark:text-dark7">{ToAddress.description}</p>
                  </div>
                </div>
              </div>
            </div>
            <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />
            <section className="flex items-center justify-center gap-4 p-6">
              <TripChatIcon>
                <button type="submit" className="w-4 h-4"></button>
              </TripChatIcon>
              <CallIcon>
                <button type="submit" className="w-full h-full"></button>
              </CallIcon>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
