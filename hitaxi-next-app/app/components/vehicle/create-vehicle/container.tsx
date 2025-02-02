import React, { useState } from 'react';
import CustomBT from '@/app/components/common/Button/Custom-BT';

enum VehicleType {
  Sedan = 0,
  SUV = 1,
  Truck = 2,
  Van = 3,
  Other = 4,
}

const createVehicle = async (token: string, vehicleData: any) => {
  try {
    const response = await fetch('https://localhost:7217/api/vehicle', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(vehicleData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating vehicle:', error);
    throw error;
  }
};

const VehicleForm = () => {
  const [plateNum, setPlateNum] = useState('');
  const [model, setModel] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>(VehicleType.Sedan);
  const [driverId, setDriverId] = useState('d1bfcfc4-7b3c-474e-8bd3-c9fda00f5871');
  const [token, setToken] = useState('your-auth-token-here'); // Replace with actual token

  const handleSubmit = async () => {
    const vehicleData = {
      PlateNum: plateNum,
      Model: model,
      VehicleType: vehicleType,
      DriverId: driverId,
    };

    try {
      const result = await createVehicle(token, vehicleData);
      console.log('Vehicle created successfully:', result);
    } catch (error) {
      console.error('Failed to create vehicle:', error);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-light dark:bg-dark2 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-center dark:text-light">Create Vehicle</h1>

      <div className="space-y-4">
     
        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-300">Plate Number</label>
          <input
            type="text"
            value={plateNum}
            onChange={(e) => setPlateNum(e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-dark3 dark:text-light focus:outline-none"
            placeholder="Enter plate number"
          />
        </div>

     
        <div>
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

      
        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-300">Driver ID</label>
          <input
            type="text"
            value={driverId}
            onChange={(e) => setDriverId(e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-dark3 dark:text-light focus:outline-none  "
            placeholder="Enter driver ID"
          />
        </div>
      </div>

    
      <div className="mt-6">
        <CustomBT title="Save Vehicle" onclick={handleSubmit} />
      </div>
    </div>
  );
};

export default VehicleForm;