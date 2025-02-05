'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Spinner } from '@nextui-org/react';
import { useGetVehicle } from '@/app/hooks/useVehicle';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { ItemCard } from '@/app/components/vehicle/item-card';

export default function VehiclePage() {
  const { vehicle, isLoading, isError, error } = useGetVehicle();
  const [vehicleData, setVehicleData] = useState<any[]>([]);
  useEffect(() => {
    if (!isLoading && vehicle) {
      setVehicleData([...vehicle]);
    }
  }, [isLoading, vehicle]);

  if (isError) {
    return <div>Error: {error?.message}</div>;
  }

  return (
    <div className="mb-[90px]">
      <div className="flex flex-col gap-[20px]">
        {isLoading ? (
          <Spinner className="h-[200px]" />
        ) : (
          <>
            {vehicleData.length > 0 ? (
              vehicleData.map((item: any) => (
                <ItemCard
                  key={item.id}
                  ItemObj={{
                    id: item.id,
                    driverId: item.driverId,
                    model: item.model,
                    plateNum: item.plateNum,
                    vehicleType: item.vehicleType,
                    numTrip: item.numTrip,
                    status: item.status,
                    confirmedStatus: item.confirmedStatus,
                  }}
                  isBottom
                />
              ))
            ) : (
              <div>No vehicle data found.</div>
            )}
            <CustomBT title="Add New Vehicle" link="/profile/vehicle/add-new" disabled={vehicleData.length >= 4} />
          </>
        )}
      </div>
    </div>
  );
}
