'use client';
import React, { useState } from 'react';
import SwipeDownDrawer from './swipe-down-drawer';
import Image from 'next/image';
import RateIcon from '@/public/svg/trip/rate.svg';
import { MoodOptions } from '@/app/core/constants/mood-options';

const MoodOption = ({ src }: { src: string }) => {
  return (
    <div className="w-[112px] h-[112px] rounded-[40px] border-transparent transition-all cursor-pointer hover:border-primary border-2 flex justify-center items-center">
      <Image alt="" src={`/img/moods/${src}`} width={80} height={80} />
    </div>
  );
};

const SplitBorder = () => {
  return (
    <span className="w-full h-0 border dark:border-dark3 border-gray-300 block rounded-full"></span>
  );
};

export default function YourMoodModal() {
  const [openModal, setOpenModal] = useState<boolean>(true);
  return (
    <SwipeDownDrawer open={openModal} setOpen={setOpenModal}>
      <div className="m-auto max-w-screen-sm w-full h-[650px] overflow-scroll scrollbar-hide flex flex-col items-center gap-6">
        <h1 className="text-[24px]">Your Mood</h1>
        <SplitBorder />
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-5 ">
            <Image
              src="/img/friends/01.png"
              className="rounded-full min-w-[60px] max-h-[60px]"
              alt=""
              width={60}
              height={60}
            />
            <div className="flex flex-col gap-[6px] ">
              <span className="text-[18px] font-[700]">Daniel Austin</span>
              <span className="text-[14px] font-[200]">
                Mercedes-Benz E-Class
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-2 items-center justify-end">
              <span className="text-[14px] font-[200]">4.8</span>
              <RateIcon />
            </div>
            <span className="text-[14px]">HSW 4736 XK</span>
          </div>
        </div>
        <SplitBorder />
        <div className="flex flex-col gap-3 items-center">
          <span className="text-[24px] font-[700]">What&apos;s Your Mood!</span>
          <span className="font-[200]">about this trip?</span>
        </div>
        <div className="w-full flex flex-wrap gap-[22px] justify-center">
          {MoodOptions.map((item) => (
            <MoodOption src={item.src} key={item.id} />
          ))}
        </div>
        <SplitBorder />
        <div className="w-full flex gap-5 mb-[40px]">
          <button className="flex justify-center items-center text-white cursor-pointer bg-dark3 rounded-[100px] font-[700] shadow-customLight h-[58px] w-1/2">
            Cancel
          </button>
          <button className="flex justify-center items-center text-dark3 cursor-pointer bg-primary rounded-[100px] font-[700] shadow-custom h-[58px] w-1/2">
            Submit
          </button>
        </div>
      </div>
    </SwipeDownDrawer>
  );
}
