'use client';

import React, { useState } from 'react';
import { CallIcon, CancelIcon, DestinationIcon, OriginIcon, StarIcon, TripChatIcon } from '../svgs';
import Image from 'next/image';
import { removeItem } from '@/app/core/utils/storage.service';
import { useDispatch } from 'react-redux';
import { ResetTripStates } from '@/app/lib/features/TripSlice';

type Driver = {
  userName: string;
  carModel: string;
  rating: string;
  plateNum: string;
  id: string;
  profileImageUrl: string;
  memberSince: string;
  licenseNumber: string;
  licenseImgUrl: string;
};

type DriverIsArrivingModalProp = {
  remainingTime: number;
  Driver: Driver;
};

export default function DriverIsArrivingModal({ remainingTime, Driver }: DriverIsArrivingModalProp) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center pointer-events-none">
      <div
        className={`max-w-screen-sm w-full rounded-t-3xl dark:bg-dark2 bg-light2 px-4 transition-all duration-300 pointer-events-auto flex flex-col ${
          isCollapsed ? 'h-20' : 'h-auto'
        }`}
      >
        {/* Collapse Button */}
        <div className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer my-2" onClick={toggleCollapse} />

        {/* Modal Content */}
        {!isCollapsed && (
          <>
            {/* Card Header */}
            <div className="w-full py-6 flex justify-between items-center">
              <p className="text-left text-lg font-bold">Driver is Arriving...</p>
              <p className="dark:text-dark7 pr-2">{remainingTime} mins</p>
            </div>
            <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />

            {/* Driver Info */}
            <section className="flex items-center p-2 justify-between">
              <div className="flex items-center justify-start gap-4">
                {Driver.profileImageUrl ? (
                  <Image
                    alt="driver image"
                    src={Driver.profileImageUrl}
                    className="rounded-full"
                    height={40}
                    width={40}
                  />
                ) : (
                  <div className="rounded-full bg-gray-300 h-10 w-10 flex items-center justify-center">
                    <span className="text-sm text-gray-600">No Image</span>
                  </div>
                )}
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

            {/* Trip Info */}
            <section className="flex items-center justify-center gap-4 p-6 mb-4">
              <button type="button" onClick={() => console.log('Cancel clicked')}>
                <CancelIcon />
              </button>
              <button type="button" onClick={() => console.log('Chat clicked')}>
                <TripChatIcon />
              </button>
              <button type="button" onClick={() => console.log('Call clicked')}>
                <CallIcon />
              </button>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
