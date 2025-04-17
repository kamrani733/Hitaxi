'use client';

import React, { useState } from 'react';
import { CallIcon, CancelIcon, StarIcon, TripChatIcon } from '../svgs';
import Image from 'next/image';
import { DriverProfile } from '@/app/core/types/Driver.type';
import UserChatTrip from '../trips/chat/user-chat-trip';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

type DriverIsArrivingModalProp = {
  remainingTime: number;
  Driver: DriverProfile;
  userId: string;
};

export default function DriverIsArrivingModal({ userId, remainingTime, Driver }: DriverIsArrivingModalProp) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const router = useRouter();
  const { t } = useTranslation('home');

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };
  const handleChatClick: () => void = () => {
    setShowChat(true);
    setIsCollapsed(true);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center pointer-events-auto">
      <div
        className={`max-w-screen-sm w-full rounded-t-3xl dark:bg-dark2 bg-light2 px-4 transition-all duration-300 pointer-events-auto flex flex-col ${
          isCollapsed ? 'h-20' : 'h-auto'
        }`}
      >
        <div className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer my-2" onClick={toggleCollapse} />

        {!isCollapsed && (
          <>
            <div className="w-full py-6 flex justify-between items-center">
              <p className="text-left text-lg font-bold">{t('Driver is Arriving...')}</p>
              <p className="dark:text-dark7 pr-2">{remainingTime} {t('mins')}</p>
            </div>
            <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />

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
                  <div className="rounded-full bg-gray-300 h-10 w-10 flex items-center justify-center"></div>
                )}
                <div className="flex flex-col justify-start">
                  <Link href={`/driver-detail?id=${Driver.id}`}>
                    <p className="font-bold">{Driver.userName}</p>
                    <p className="text-sm text-dark7">{Driver.carModel}</p>
                  </Link>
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

            <section className="flex items-center justify-center gap-4 p-6 mb-4">
              <button type="button" onClick={() => router.push('cancel-trip')}>
                <CancelIcon />
              </button>
              <button type="button" onClick={handleChatClick}>
                <TripChatIcon />
              </button>
            </section>
          </>
        )}
      </div>
      {showChat && <UserChatTrip userId={userId} receiverId={Driver.id} onClose={() => setShowChat(false)} />}
    </div>
  );
}
