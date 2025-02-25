import React, { useEffect } from 'react';

import YearsIcon from '@/public/svg/driver-detail/years.svg';
import TripsIcon from '@/public/svg/driver-detail/trips.svg';
import RateIcon from '@/public/svg/driver-detail/rate.svg';
import DriverData from '@/app/config/mock/driver.json';
import { DriverProfile } from '@/app/core/types/Driver.type';

const Data = DriverData[0];

export default function ContentSection({ data }: { data: DriverProfile | undefined }) {
  const GetYear = () => {
    const currentYear = new Date().getFullYear();
    const yearsOfMembership = data?.yearsOfMembership;

    if (yearsOfMembership) {
      if (currentYear - yearsOfMembership == 0) {
        return 'New';
      } else {
        return currentYear - yearsOfMembership;
      }
    }
  };

  return (
    <>
      <div className="rounded-3xl h-[160px] w-full dark:bg-dark2 bg-white shadow-customLight mt-[24px] flex items-center justify-around gap-6 max-w-[400px] mx-auto">
        <div className="flex flex-col gap-1 justify-center items-center">
          <YearsIcon />
          <span className="mt-2 text-[18px] font-[700]">{GetYear()}</span>
          <span className="text-[12px] font-[200]">years</span>
        </div>
        <div className="flex flex-col gap-1 justify-center items-center">
          <TripsIcon />
          <span className="mt-2 text-[18px] font-[700]">{data?.numTrips}</span>
          <span className="text-[12px] font-[200]">Trips</span>
        </div>
        <div className="flex flex-col gap-1 justify-center items-center">
          <RateIcon />
          <span className="mt-2 text-[18px] font-[700]">{data?.rating}</span>
          <span className="text-[12px] font-[200]">Ratings</span>
        </div>
      </div>
      <div className="rounded-3xl h-[160px] w-full dark:bg-dark2 bg-white shadow-customLight mt-[24px] max-w-[400px] mx-auto p-6 flex flex-col justify-around">
        <div className="flex justify-between items-center">
          <span className="font-[200]">Member Since</span>
          <span className="text-[18px] font-[700]">{Data.MemberSince}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-[200]">Car Model</span>
          <span className="text-[18px] font-[700]">{data?.carModel}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-[200]">Plate Number</span>
          <span className="text-[18px] font-[700]">{data?.plateNum}</span>
        </div>
      </div>
    </>
  );
}
