'use client';
import React, { useState } from 'react';
import SwipeDownDrawer from './swipe-down-drawer';
import Image from 'next/image';
import RateIcon from '@/public/svg/trip/rate.svg';
import { MoodOptions } from '@/app/core/constants/mood-options';
type Driver = {
  name: string;
  vehicle: string;
  starNumber: string;
  plateNumber: string;
  id: string;
  img: string;
};

type MoodModalProp = {
  Driver: Driver;
  onSubmit: (mood?: string) => void; // Pass the selected mood on submit
};
const MoodOption = ({
  src,
  onClick,
  isSelected,
}: {
  src: string;
  onClick: () => void;
  isSelected: boolean;
}) => {
  return (
    <div
      onClick={onClick}
      className={`w-[112px] h-[112px] rounded-[40px] border-2 flex justify-center items-center transition-all cursor-pointer ${
        isSelected ? 'border-primary' : 'border-transparent'
      } hover:border-primary`}
    >
      <Image alt="" src={`/img/moods/${src}`} width={80} height={80} />
    </div>
  );
};

const SplitBorder = () => {
  return (
    <span className="w-full h-0 border dark:border-dark3 border-gray-300 block rounded-full"></span>
  );
};

export default function YourMoodModal({ Driver, onSubmit }: MoodModalProp) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null); // Track selected mood

  // Unified handler for both Cancel and Submit buttons
  const handleSubmit = (action: 'cancel' | 'submit') => {
    if (action === 'submit') {
      console.log('User submitted their mood:', selectedMood);
    } else if (action === 'cancel') {
      console.log('User canceled the mood submission.');
    }
    onSubmit(); // Pass the selected mood on submit

    setOpenModal(false); // Close modal
  };

  const [openModal, setOpenModal] = useState<boolean>(true);
  return (
    <SwipeDownDrawer open={openModal} setOpen={setOpenModal}>
      <div className="m-auto max-w-screen-sm w-full h-[650px] overflow-scroll scrollbar-hide flex flex-col items-center gap-6">
        <h1 className="text-[24px]">Your Mood</h1>
        <SplitBorder />
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-5 ">
            <Image
              src={Driver.img}
              className="rounded-full min-w-[60px] max-h-[60px]"
              alt=""
              width={60}
              height={60}
            />
            <div className="flex flex-col gap-[6px] ">
              <span className="text-[18px] font-[700]">{Driver.name}</span>
              <span className="text-[14px] font-[200]">{Driver.vehicle}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-2 items-center justify-end">
              <span className="text-[14px] font-[200]">
                {Driver.starNumber}
              </span>
              <RateIcon />
            </div>
            <span className="text-[14px]">{Driver.plateNumber}</span>
          </div>
        </div>
        <SplitBorder />
        <div className="flex flex-col gap-3 items-center">
          <span className="text-[24px] font-[700]">What&apos;s Your Mood!</span>
          <span className="font-[200]">about this trip?</span>
        </div>
        <div className="w-full flex flex-wrap gap-[22px] justify-center">
          {MoodOptions.map((item) => (
            <MoodOption
              key={item.id}
              src={item.src}
              isSelected={selectedMood === item.src}
              onClick={() => setSelectedMood(item.src)}
            />
          ))}
        </div>
        <SplitBorder />
        <div className="w-full flex gap-5 mb-[40px]">
          <button
            onClick={() => handleSubmit('cancel')}
            className="flex justify-center items-center text-white cursor-pointer bg-dark3 rounded-[100px] font-[700] shadow-customLight h-[58px] w-1/2"
          >
            Cancel
          </button>
          <button
            onClick={() => handleSubmit('submit')}
            className="flex justify-center items-center text-dark3 cursor-pointer bg-primary rounded-[100px] font-[700] shadow-custom h-[58px] w-1/2"
          >
            Submit
          </button>
        </div>
      </div>
    </SwipeDownDrawer>
  );
}
