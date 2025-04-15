'use client';

import React from 'react';
import CarIcon from '@/public/svg/vehicle/car.svg';
import PlateIcon from '@/public/svg/vehicle/plate.svg';
import { VehicleType } from '@/app/core/types/Vehicle.type';
import ImageSection from '../image-section';
import { useTranslation } from 'react-i18next';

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
      return 'Unknown';
  }
};

export default function HeroCard({
  Detail,
}: {
  Detail: { carName: string; type: number; plate: string; imageAddress: string | null | undefined; id: string };
}) {
  const { t } = useTranslation('profile');
  return (
    <div
      className={`w-full ${Detail.imageAddress ? 'h-fit' : ' h-[260px]'}  mt-5 mb-10 dark:bg-dark2 bg-light0 rounded-[16px] shadow-lg px-6 py-6 outline-none`}
    >
      <div className="flex flex-col gap-6 h-full justify-center">
        {Detail.imageAddress && (
          <ImageSection
            type="Vehicle"
            vehicleId={Detail.id}
            imageAddress={Detail.imageAddress ? Detail.imageAddress : undefined}
          />
        )}

        <h1 className="text-2xl font-bold text-dark11 text-center truncate">{Detail.carName || t('Car Name')}</h1>

        <div className="text-lg text-dark11 flex flex-row justify-center gap-6 sm:gap-10">
          <div className="flex w-1/2 gap-2 items-center justify-center">
            <CarIcon className="stroke-dark11 w-8 h-8" />
            <span className="font-medium">{getVehicleTypeName(Detail.type)}</span>
          </div>

          <div className="flex w-1/2 gap-2 items-center justify-center min-w-fit ">
            <PlateIcon className="fill-dark11 w-8 h-8" />
            <span className="font-medium">{Detail.plate || t('Plate Number')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
