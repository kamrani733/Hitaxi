import React from 'react';

import YearsIcon from '@/public/svg/driver-detail/years.svg';
import TripsIcon from '@/public/svg/driver-detail/trips.svg';
import RateIcon from '@/public/svg/driver-detail/rate.svg';

export default function ContentSection() {
  return (
    <>
      <div className="rounded-3xl h-[160px] w-full dark:bg-dark2 bg-white shadow-customLight mt-[24px] flex items-center justify-around gap-6 max-w-[400px] mx-auto">
        <div className="flex flex-col gap-1 justify-center items-center">
          <YearsIcon />
          <span className="mt-2 text-[18px] font-[700]">5</span>
          <span className="text-[12px] font-[200]">years</span>
        </div>
        <div className="flex flex-col gap-1 justify-center items-center">
          <TripsIcon />
          <span className="mt-2 text-[18px] font-[700]">279</span>
          <span className="text-[12px] font-[200]">Trips</span>
        </div>
        <div className="flex flex-col gap-1 justify-center items-center">
          <RateIcon />
          <span className="mt-2 text-[18px] font-[700]">4.8</span>
          <span className="text-[12px] font-[200]">Ratings</span>
        </div>
      </div>
      <div className="rounded-3xl h-[160px] w-full dark:bg-dark2 bg-white shadow-customLight mt-[24px] max-w-[400px] mx-auto p-6 flex flex-col justify-around">
        <div className="flex justify-between items-center">
          <span className="font-[200]">Member Since</span>
          <span className="text-[18px] font-[700]">July 15, 2019</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-[200]">Car Model</span>
          <span className="text-[18px] font-[700]">Mercedes-Benz E-Class</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-[200]">Plate Number</span>
          <span className="text-[18px] font-[700]">HSW 4736 XK</span>
        </div>
      </div>
    </>
  );
}
