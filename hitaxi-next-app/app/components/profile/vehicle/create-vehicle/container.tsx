'use client';
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { useCreateVehicle } from '@/app/core/services/hooks/vehicle/useCreateVehicle';
import { useEditVehicle } from '@/app/core/services/hooks/vehicle/useEditVehicle';
import { VehicleType } from '@/app/core/types/Vehicle.type';
import toast from 'react-hot-toast';
import HeroCard from '../hero-card';
const VehicleForm = () => {
  const searchParams = useSearchParams();

  const [plateNum, setPlateNum] = useState('');
  const [model, setModel] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>(VehicleType.Sedan);
  const [vehicleStatus, setVehicleStatus] = useState<number>(2);

  const [vehicleId, setVehicleId] = useState('');
  const [imageAddress, setImageAddress] = useState<string | null>();
  const [buttonTitle, setButtonTitle] = useState('Save Vehicle');
  const { mutate: createVehicle } = useCreateVehicle();
  const { mutate: editVehicle } = useEditVehicle();

  useEffect(() => {
    const plateNumFromQuery = searchParams.get('plateNum');
    const modelFromQuery = searchParams.get('model');
    const vehicleTypeFromQuery = searchParams.get('vehicleType');
    const vehicleIdFromQuery = searchParams.get('vehicleId');
    const vehicleStatusFromQuery = searchParams.get('status');
    const imageAddress = searchParams.get('imageAddress');

    if (plateNumFromQuery) {
      setPlateNum(plateNumFromQuery);
      setButtonTitle('Edit Vehicle');
    }
    if (modelFromQuery) setModel(modelFromQuery);
    if (imageAddress) setImageAddress(imageAddress);
    if (vehicleTypeFromQuery) setVehicleType(Number(vehicleTypeFromQuery) as VehicleType);
    if (vehicleIdFromQuery) setVehicleId(vehicleIdFromQuery);
    if (vehicleStatusFromQuery) setVehicleStatus(Number(vehicleStatusFromQuery));
  }, [searchParams]);

  const handleSubmit = () => {
    if (!plateNum || !model) {
      toast.error('Please fill in all fields.');
      return;
    }

    const vehicleData = { plateNum, model, vehicleType, status: vehicleStatus };

    if (vehicleId) {
      vehicleData.status = vehicleStatus;
      editVehicle({ vehicleObj: vehicleData, vehicleId });
    } else {
      createVehicle(vehicleData);
    }
  };

  return (
    <div className="mb-[48px] h-full flex justify-between flex-col">
      <HeroCard
        Detail={{
          carName: model,
          plate: plateNum,
          type: vehicleType,
          imageAddress: imageAddress,
          id: vehicleId,
        }}
        key={model}
      />

      <div>
        <label className="font-bold mx-2 text-dark11" htmlFor="model">
          Model
        </label>
        <input
          id="model"
          type="text"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="w-full h-[56px] mt-2 dark:bg-dark2 bg-light0 mb-7 rounded-[12px] px-[20px] py-[18px] outline-none"
          placeholder="Model"
          required
        />
      </div>
      <div className="flex gap-[24px] flex-grow">
        <div className="w-1/2">
          <label className="font-bold mx-2 text-dark11" htmlFor="plateNum">
            Plate Number
          </label>
          <input
            id="plateNum"
            type="text"
            value={plateNum}
            onChange={(e) => setPlateNum(e.target.value)}
            className="w-full h-[56px] dark:bg-dark2 bg-light0 mt-2 rounded-[12px] px-[20px] py-[18px] outline-none"
            placeholder="Plate Number"
            required
          />
        </div>
        <div className="w-1/2">
          <label className="font-bold mx-2 text-dark11" htmlFor="vehicleType">
            Vehicle Type
          </label>
          <select
            id="vehicleType"
            value={vehicleType}
            onChange={(e) => setVehicleType(Number(e.target.value) as VehicleType)}
            className="w-full px-5 border-0 mt-2 h-[56px] dark:bg-dark2 bg-light0 dark:text-light0 text-dark2 rounded-[12px] outline-none"
          >
            <option value={VehicleType.Sedan}>Sedan</option>
            <option value={VehicleType.SUV}>SUV</option>
            <option value={VehicleType.Truck}>Truck</option>
            <option value={VehicleType.Van}>Van</option>
            <option value={VehicleType.Other}>Other</option>
          </select>
        </div>
      </div>
      <div className="mt-10">
        <CustomBT title={buttonTitle} onclick={handleSubmit} />
      </div>
    </div>
  );
};

export default VehicleForm;
