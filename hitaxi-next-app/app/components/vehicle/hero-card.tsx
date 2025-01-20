import React from 'react';
//icons
import CarIcon from '@/public/svg/vehicle/car.svg';
import PlateIcon from '@/public/svg/vehicle/plate.svg';

export default function HeroCard({
  Detail,
}: {
  Detail?: { carName: string | null; type: string | null; plate: string | null };
}) {
  return (
    <div className="w-full h-[170px] dark:bg-dark3 bg-[#FAFAFA] shadow-sm rounded-[26px] p-[31px] overflow-scroll">
      <div className="flex flex-col gap-5">
        <h1 className="text-[24px] font-bold text-[#cecccc] text-center">
          {Detail?.plate ? Detail.carName : '.................'}
        </h1>
        <div className="text-[24px] text-[#cecccc] flex justify-center gap-4">
          <div className="flex gap-2 items-center">
            <CarIcon className="stroke-[#cecccc] w-8 h-8" />
            <span>{Detail?.plate ? Detail.type : '.................'}</span>
          </div>
          <div className="flex gap-2 items-center">
            <PlateIcon className="fill-[#cecccc] " />
            <span>{Detail?.plate ? Detail.plate : '.................'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
