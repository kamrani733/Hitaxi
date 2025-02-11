import React from 'react';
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
      return '-----------------';
  }
};

export default function HeroCard({
  Detail,
}: {
  Detail?: { carName: string | null; type: number | null; plate: string | null };
}) {
  return (
    <div className="w-full h-[260px] mt-5 mb-10 dark:bg-dark2 bg-light0 rounded-[16px] shadow-lg px-6 py-6 outline-none transition-transform hover:scale-105">
      <div className="flex flex-col gap-6 h-full justify-center">
        <h1 className="text-2xl font-bold text-dark11 text-center truncate">
          {Detail?.plate ? Detail.carName : 'Car Name'}
        </h1>

        <div className="text-lg text-dark11 flex flex-col sm:flex-row justify-center gap-6 sm:gap-10">
          <div className="flex w-3/6 gap-2 items-center justify-center">
            <CarIcon className="stroke-dark11 w-8 h-8" />
            <span className="font-medium">{Detail?.plate ? getVehicleTypeName(Detail.type) : 'Plat Number'}</span>
          </div>

          <div className="flex w-3/6 gap-2 items-center justify-center">
            <PlateIcon className="fill-dark11 w-8 h-8" />
            <span className="font-medium">{Detail?.plate ? Detail.plate : 'Car type'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
