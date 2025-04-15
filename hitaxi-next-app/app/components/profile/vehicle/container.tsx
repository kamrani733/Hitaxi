'use client';
import React, { useEffect, useState } from 'react';
import { Spinner } from '@heroui/react';
import { useGetVehicle } from '@/app/core/services/hooks/vehicle/useVehicle';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { ItemCard } from '@/app/components/profile/vehicle/item-card';
import { useTranslation } from 'react-i18next';
import Navbar from '../../layout/navbar';

export default function VehiclePage() {
  const { vehicle, isLoading, isError, error, refetch } = useGetVehicle();
  const [vehicleData, setVehicleData] = useState<any[]>([]);
  const { t } = useTranslation('profile');

  useEffect(() => {
    refetch();
  }, [refetch]);

  useEffect(() => {
    if (!isLoading && vehicle !== undefined) {
      setVehicleData(Array.isArray(vehicle) ? [...vehicle] : []);
    }
  }, [isLoading, vehicle]);

  if (isError) {
    return <div className="m-auto mt-10">Error: {error?.message || 'An unexpected error occurred.'}</div>;
  }

  return (
    <>
      <Navbar title={t('Vehicles')} hasChildNode rootRouter="/profile" />

      <div className="mb-[90px]">
        <div className="flex flex-col gap-[20px] mt-5">
          {isLoading ? (
            <Spinner className="h-[200px]" />
          ) : (
            <>
              {vehicleData.length > 0 ? (
                vehicleData.map((item) => (
                  <ItemCard
                    key={item?.id || Math.random()}
                    ItemObj={item}
                    isBottom
                    setVehicleData={setVehicleData}
                    vehicleData={[]}
                  />
                ))
              ) : (
                <div className="m-auto mt-10"> {t('No Vehicle Found')}</div>
              )}
              <CustomBT title={t('Add New Vehicle')} link="/profile/vehicle/add-new" />
            </>
          )}
        </div>
      </div>
    </>
  );
}
