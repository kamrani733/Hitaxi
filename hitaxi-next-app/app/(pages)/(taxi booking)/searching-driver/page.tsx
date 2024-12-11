'use client';

import Navbar from '@/app/components/layout/navbar';
import React from 'react';
import Logo from '@/public/svg/searching/logo.svg';
import MapPath from '@/public/svg/searching/map-path.svg';
import { PulsatingDots } from '@/app/components/searching-driver/pulsating-dots';
import DragCancel from '@/app/components/searching-driver/drag-cancel';
import ContentLoading from '@/app/components/searching-driver/content-loading';

export default function page() {
  return (
    <div className=" h-screen overflow-hidden relative px-3">
      <Navbar title="Searching for Driver" titleClassName="mt-1" hasChildNode />
      <div className="flex items-center flex-col w-full gap-[8px]">
        <MapPath className="absolute top-[60px]" />
        <Logo className="relative mt-[20px]" />
        <span className="mt-[8px] text-[20px] relative flex gap-2 dark:text-black text-white">
          Searching Ride
          <PulsatingDots />
        </span>
        <span className="text-[18px] relative flex gap-2 dark:text-black text-white">
          This may take a few seconds
          <PulsatingDots />
        </span>
        <div className="absolute left-0 right-0 bottom-0 top-[420px] m-auto">
          <ContentLoading />
        </div>
        <div className="absolute bottom-3">
          <DragCancel />
        </div>
      </div>
    </div>
  );
}
