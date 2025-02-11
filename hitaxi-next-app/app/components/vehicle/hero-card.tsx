import React from 'react';
//icons
import CarIcon from '@/public/svg/vehicle/car.svg';
import PlateIcon from '@/public/svg/vehicle/plate.svg';
import { VehicleType } from '@/app/core/types/Vehicle.type';

 

 const getVehicleTypeName = (type: number | null): string => {
  switch (type) {
    case VehicleType.Sedan:
      return 'Sedan';
    case VehicleType.SUV:
      return 'SUV';
    case VehicleType.Truck:
      return 'Truck';
    case VehicleType.Van:
      return 'Van';
    case VehicleType.Other:
      return 'Other';
    default:
      return '.................';
  }
};

export default function HeroCard({
  Detail,
}: {
  Detail?: { carName: string | null; type: number | null; plate: string | null };
}) {
  return (
    <div className="w-full h-[170px] mt-5 mb-10 dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] outline-none">
      <div className="flex flex-col gap-5">
        <h1 className="text-[24px] my-2 font-bold text-dark11 text-center">
          {Detail?.plate ? Detail.carName : '.................'}
        </h1>
        <div className="text-[24px] text-dark11 flex justify-center gap-4">
          <div className="flex   gap-2 items-center">
            <CarIcon className="stroke-dark11 w-6 h-6" />
            <span>
              {Detail?.plate ? getVehicleTypeName(Detail.type) : '.................'}
            </span>
          </div>
          <div className="  flex gap-2 items-center">
            <PlateIcon className="fill-dark11 w-6 h-6"  />
            <span>{Detail?.plate ? Detail.plate : '.................'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}