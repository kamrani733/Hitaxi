'use client';

import React, { JSXElementConstructor, useState } from 'react';
import { CallIcon, CancelIcon, TripChatIcon } from '../svgs';
import UserChatTrip from '../trips/chat/user-chat-trip';
import { isValidUrl } from '@/app/config/validation';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import TripFab from '../overlays/start-trip-fab';
import AvatarImg from '../common/avatar-img';
import { useTranslation } from 'react-i18next';

type DriverIsArrivingModalProp = {
  userId: string;
  remainingTime: number;
  userProfile: { fullName: string; profileImageUrl: string; phoneNumber: string; id: string };
  setIsWarningModalOpen: (e: boolean) => void;
};

export default function DriverSideIsArrivingModal({
  remainingTime,
  userProfile,
  userId,
  setIsWarningModalOpen,
}: DriverIsArrivingModalProp) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const router = useRouter();
  const { t } = useTranslation('home');

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };
  const handleChatClick = () => {
    setShowChat(true);
    setIsCollapsed(true);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center pointer-events-none">
      <div
        className={`max-w-screen-sm  pointer-events-auto w-full rounded-t-3xl dark:bg-dark2 bg-light2 px-4 transition-all duration-300 flex flex-col ${
          isCollapsed ? 'h-20' : 'h-auto'
        }`}
      >
        <div className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer my-2" onClick={toggleCollapse} />

        {!isCollapsed && (
          <>
            <div className="w-full py-6 flex justify-between items-center">
              <p className="text-left text-lg font-bold">{userProfile.fullName} {t('is Waiting For you...')}</p>
              <p className="dark:text-dark7 pr-2">{remainingTime} {t('mins')}</p>
            </div>
            <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />

            <section className="flex items-center p-2 justify-between">
              <div className="flex items-center justify-start gap-4">
                {isValidUrl(userProfile.profileImageUrl) ? (
                  <AvatarImg alt="driver image" src={userProfile.profileImageUrl} height={40} width={40} />
                ) : (
                  <div className="rounded-full bg-gray-300 h-10 w-10 flex items-center justify-center">
                    <span className="text-sm text-gray-600"></span>
                  </div>
                )}
                <div className="flex flex-col justify-start">
                  <p className="font-bold">{userProfile.fullName}</p>
                </div>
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

              <TripFab fabText={t('Start The Trip!')} onTripClick={() => setIsWarningModalOpen(true)} />
            </section>
          </>
        )}
      </div>
      {showChat && (
        <div className="fixed inset-0 z-50 flex items-end justify-center pointer-events-auto">
          <UserChatTrip userId={userId} receiverId={userProfile.id} onClose={() => setShowChat(false)} />
        </div>
      )}
    </div>
  );
}
