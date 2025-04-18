'use client';

import React, { useState, useEffect } from 'react';
import { CallIcon, DestinationIcon, OriginIcon, StarIcon, TripChatIcon } from '../svgs';
import Image from 'next/image';
import { DriverProfile } from '@/app/core/types/Driver.type';
import UserChatTrip from '../trips/chat/user-chat-trip';
import { useTranslation } from 'react-i18next';

type Address = {
  name: string;
  description: string;
  lat: number;
  lng: number;
};

type TripToDestinationModalProp = {
  FromAddress: Address;
  ToAddress: Address;
  DistanceInKm: number;
  Driver: DriverProfile;
  userId: string;
};

export default function TripToDestinationModal({
  FromAddress,
  ToAddress,
  DistanceInKm,
  Driver,
  userId,
}: TripToDestinationModalProp) {
  const { t } = useTranslation(['auth']);
  const [expandTripInfo, setExpandTripInfo] = useState(true); // Correctly initialize state
  const [showChat, setShowChat] = useState(false); // New state for chat visibility
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const toggleExpand = () => {
    setExpandTripInfo((prev) => !prev); // Fix toggle logic
  };
  const handleChatClick: () => void = () => {
    setShowChat(true);
    setExpandTripInfo(true); // Collapse the modal when opening chat};
  };
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="max-w-screen-sm bottom-0 rounded-t-3xl gap-1 w-full fixed flex flex-col justify-center rounded-md dark:bg-dark2 bg-light2 px-4 z-100">
        {' '}
        <div className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer" onClick={toggleExpand} />
        {/* Card Header */}
        <div className="w-full p-2 pt-4 flex justify-between items-center">
          <p className="text-left font-bold">{isClient ? t('modals.tripToDestination.title') : "Trip to Destination"}</p>
          <p className="dark:text-dark7 pr-2">{DistanceInKm} km</p>
        </div>
        <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />
        {/* Driver Info */}
        <section className="flex items-center p-2 justify-between">
          <div className="flex items-center justify-start gap-4">
            {Driver.profileImageUrl ? (
              <Image alt="driver image" src={Driver.profileImageUrl} className="rounded-full" height={40} width={40} />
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
        {expandTripInfo && (
          <>
            <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />
            {/* Trip Info */}
            <div className="flex self-start justify-start items-start w-full pb-1">
              <div className="flex flex-col items-center gap-1">
                <OriginIcon />
                <span>
                  <div className="text-[0.15rem] text-dark7" style={{ lineHeight: '0.4rem', margin: '0' }}>
                    |
                  </div>
                  <div className="text-[0.25rem] text-dark7" style={{ lineHeight: '0.4rem', margin: '0' }}>
                    |
                  </div>
                  <div className="text-[0.15rem] text-dark7" style={{ lineHeight: '0.4rem', margin: '0' }}>
                    |
                  </div>
                </span>
                <DestinationIcon />
              </div>
              <div className="flex flex-col w-full gap-4 ml-4 text-sm">
                <div className="flex items-center p-3 justify-between rounded-md w-full">
                  <div className="flex flex-col">
                    <h3 className="font-bold">{isClient ? t('modals.tripToDestination.myCurrentLocation') : "My Current Location"}</h3>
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
              <button
                type="button"
                onClick={handleChatClick} // Updated click handler
              >
                <TripChatIcon />
              </button>
              <button type="button" onClick={() => console.log('Call clicked')}>
                <CallIcon />
              </button>
            </section>
            {/* Render chat when showChat is true */}
          </>
        )}
      </div>
      {showChat && (
        <UserChatTrip
          userId={userId} // Make sure userProfile contains proper IDs
          receiverId={Driver.id} // You need to get driver ID from your state/context
          onClose={() => setShowChat(false)} // Add close handler
        />
      )}
    </div>
  );
}
