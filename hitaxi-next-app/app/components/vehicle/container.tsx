'use client';
import React, { useEffect, useState } from 'react';
import { Spinner } from '@nextui-org/react';
import { useGetVehicle } from '@/app/hooks/useVehicle';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { ItemCard } from '@/app/components/vehicle/item-card';

export default function VehiclePage() {
  const { vehicle, isLoading, isError, error, refetch } = useGetVehicle();
  const [vehicleData, setVehicleData] = useState<any[]>([]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  useEffect(() => {
    if (!isLoading && vehicle !== undefined) {
      setVehicleData(Array.isArray(vehicle) ? [...vehicle] : []);
    }
  }, [isLoading, vehicle]);

  if (isError) {
    return <div>Error: {error?.message || 'An unexpected error occurred.'}</div>;
  }

  return (
    <div className="mb-[90px]">
      <div className="flex flex-col gap-[20px]">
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
                />
              ))
            ) : (
              <div>No vehicle data found.</div>
            )}
            <CustomBT
              title="Add New Vehicle"
              link="/profile/vehicle/add-new"
              disabled={vehicleData.length >= 4}
            />
          </>
        )}
      </div>
    </div>
  );
}
