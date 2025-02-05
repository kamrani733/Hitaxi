'use client';

import React, { useState } from 'react';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { useCreateVehicle } from '@/app/hooks/useCreateVehicle';
import { getItem } from '@/app/core/utils/storage.service';
enum VehicleType {
  Sedan = 0,
  SUV = 1,
  Truck = 2,
  Van = 3,
  Other = 4,
}

const VehicleForm = () => {
  const [plateNum, setPlateNum] = useState('');
  const [model, setModel] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>(VehicleType.Sedan);
  const [driverId, setDriverId] = useState(getItem('driverId'));

  const { mutate, isPending, data, error } = useCreateVehicle();
  const handleSubmit = async () => {
    const vehicleData = {
      plateNum: plateNum,
      model: model,
      vehicleType: vehicleType,
      driverId: driverId,
    };

    try {
      const result = await mutate(vehicleData);
      console.log('Vehicle created successfully:', result);
    } catch (error) {
      console.error('Failed to create vehicle:', error);
    }
    setPlateNum("");
    setModel("");
  };

  return (
    <div className="mb-[48px] h-full flex justify-between flex-col">
      <div className="flex flex-col gap-[24px] flex-grow">
        <div>
          <input
            type="text"
            value={plateNum}
            onChange={(e) => setPlateNum(e.target.value)}
            className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] outline-none"
            placeholder="Plate Number :"
          />
        </div>
        <div>
          <input
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] outline-none"
            placeholder="Model :"
          />
        </div>
        <div>
          <select
            value={vehicleType}
            onChange={(e) => setVehicleType(parseInt(e.target.value, 10))}
            className="w-full px-5 border-0 h-[56px] dark:bg-dark2 bg-light0 dark:text-light0 text-dark2 rounded-[12px] outline-none"
          >
            <option value={VehicleType.Sedan}>Sedan</option>
            <option value={VehicleType.SUV}>SUV</option>
            <option value={VehicleType.Truck}>Truck</option>
            <option value={VehicleType.Van}>Van</option>
            <option value={VehicleType.Other}>Other</option>
          </select>
        </div>
      </div>

      <div className=" mt-52">
        <CustomBT title={isPending ? 'Saving Vehicle...' : 'Save Vehicle'} onclick={handleSubmit} />
      </div>
      {error && <p className="text-red-500 mt-4">{error.message}</p>}
      {data && <p className="text-green-500 mt-4">Vehicle created successfully!</p>}
    </div>
  );
};

export default VehicleForm;
