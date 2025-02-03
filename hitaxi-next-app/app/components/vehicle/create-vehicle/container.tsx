'use client';

import React, { useState } from 'react';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { useCreateVehicle } from '@/app/hooks/useCreateVehicle';
import { getItem } from '@/app/core/utils/storage.service';
import MoreIcon from '@/public/svg/more-dot.svg';
import CarIcon from '@/public/svg/vehicle/car.svg';
import PlateIcon from '@/public/svg/vehicle/plate.svg';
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
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-light dark:bg-dark2 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-center dark:text-light">Create Vehicle</h1>
      <div className="space-y-2">
        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-300">Plate Number</label>
        {/* <PlateIcon className="dark:stroke-light stroke-dark" /> */}
        <input
            type="text"
            value={plateNum}
            onChange={(e) => setPlateNum(e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-dark3 dark:text-light focus:outline-none"
            placeholder="Enter plate number"
          />
        </div>
        <div>
        {/* <CarIcon className="dark:stroke-light stroke-dark" /> */}
        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Model</label>
          <input
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-dark3 dark:text-light focus:outline-none"
            placeholder="Enter model"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-300">Vehicle Type</label>
          <select
            value={vehicleType}
            onChange={(e) => setVehicleType(parseInt(e.target.value, 10))}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-dark3 dark:text-light focus:outline-none"
          >
            <option value={VehicleType.Sedan}>Sedan</option>
            <option value={VehicleType.SUV}>SUV</option>
            <option value={VehicleType.Truck}>Truck</option>
            <option value={VehicleType.Van}>Van</option>
            <option value={VehicleType.Other}>Other</option>
          </select>
        </div>
      </div>

      <div className="mt-6">
        <CustomBT title={isPending ? 'Saving Vehicle...' : 'Save Vehicle'} onclick={handleSubmit} />
      </div>

       {error && <p className="text-red-500 mt-4">{error.message}</p>}
      {data && <p className="text-green-500 mt-4">Vehicle created successfully!</p>}
    </div>
  );
};

export default VehicleForm;
