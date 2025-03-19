'use client';

import React, { useState } from 'react';
import { CallIcon, CancelIcon, TripChatIcon } from '../svgs';
import UserChatTrip from '../trips/chat/user-chat-trip';

type DriverIsArrivingModalProp = {
  userId: string; // Added userId prop
  remainingTime: number;
  userProfile: { fullName: string; profileImageUrl: string; phoneNumber: string; id: string }; // Added ID to the userProfile object
};

export default function DriverSideIsArrivingModal({ remainingTime, userProfile, userId }: DriverIsArrivingModalProp) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showChat, setShowChat] = useState(false); // New state for chat visibility
  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };
  const handleChatClick = () => {
    setShowChat(true);
    setIsCollapsed(true); // Collapse the modal when opening chat
  };
  // A simple validity check for image URLs.
  /* const isValidImageUrl = (url: string): boolean => {
    return url.startsWith('/') || url.startsWith('http');
  }; */
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center pointer-events-none">
      <div
        className={`max-w-screen-sm  pointer-events-auto w-full rounded-t-3xl dark:bg-dark2 bg-light2 px-4 transition-all duration-300 flex flex-col ${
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
              <p className="text-left text-lg font-bold">{userProfile.fullName} is Waiting For you...</p>
              <p className="dark:text-dark7 pr-2">{remainingTime} mins</p>
            </div>
            <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />

            {/* Driver Info */}
            <section className="flex items-center p-2 justify-between">
              <div className="flex items-center justify-start gap-4">
                {/* {isValidImageUrl(userProfile.profileImageUrl) ? (
                  <Image
                    alt="driver image"
                    src={userProfile.profileImageUrl}
                    className="rounded-full"
                    height={40}
                    width={40}
                  />
                ) : ( */}
                <div className="rounded-full bg-gray-300 h-10 w-10 flex items-center justify-center">
                  <span className="text-sm text-gray-600">No Image</span>
                </div>
                {/* )} */}
                <div className="flex flex-col justify-start">
                  <p className="font-bold">{userProfile.fullName}</p>
                </div>
              </div>
            </section>
            <hr className="h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10 mb-1" />

            {/* Trip Info */}
            <section className="flex items-center justify-center gap-4 p-6 mb-4">
              <button type="button" onClick={() => console.log('Cancel clicked')}>
                <CancelIcon />
              </button>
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
          </>
        )}
      </div>
      {/* Render chat when showChat is true */}
      {showChat && (
        <div className="fixed inset-0 z-50 flex items-end justify-center pointer-events-auto">
          <UserChatTrip
            userId={userId} // Make sure userProfile contains proper IDs
            receiverId={userProfile.id} // You need to get driver ID from your state/context
            onClose={() => setShowChat(false)} // Add close handler
          />
        </div>
      )}
    </div>
  );
}
