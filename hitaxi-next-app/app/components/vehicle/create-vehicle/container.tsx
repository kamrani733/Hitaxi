'use client';
import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { useCreateVehicle } from '@/app/hooks/useCreateVehicle';
import { useEditVehicle } from '@/app/hooks/useEditVehicle';
import { VehicleType } from '@/app/core/types/Vehicle.type';
import toast from 'react-hot-toast';
import HeroCard from '../hero-card';
const VehicleForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [plateNum, setPlateNum] = useState('');
  const [model, setModel] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>(VehicleType.Sedan);
  const [vehicleId, setVehicleId] = useState('');
  const [buttonTitle, setButtonTitle] = useState('Save Vehicle');
  const [isLoading, setIsLoading] = useState(false);

  const { mutate: createVehicle, isPending: isCreating } = useCreateVehicle({
    onSuccess: () => {
      toast.success('Vehicle created successfully');
      router.push('/profile/vehicle');
    },
  });

  const { mutate: editVehicle, isPending: isEditing } = useEditVehicle({
    onSuccess: () => {
      toast.success('Vehicle edited successfully');
      router.push('/profile/vehicle');
    },
  });
  useEffect(() => {
    const plateNumFromQuery = searchParams.get('plateNum');
    const modelFromQuery = searchParams.get('model');
    const vehicleTypeFromQuery = searchParams.get('vehicleType');
    const vehicleIdFromQuery = searchParams.get('vehicleId');
  
     if (plateNumFromQuery && plateNum !== plateNumFromQuery) {
      setPlateNum(plateNumFromQuery);
    }
    if (modelFromQuery && model !== modelFromQuery) {
      setModel(modelFromQuery);
    }
    if (vehicleTypeFromQuery && vehicleType !== Number(vehicleTypeFromQuery)) {
      setVehicleType(Number(vehicleTypeFromQuery) as VehicleType);
    }
    if (vehicleIdFromQuery && vehicleId !== vehicleIdFromQuery) {
      setVehicleId(vehicleIdFromQuery);
    }
  
     if (plateNumFromQuery) {
      setButtonTitle('Edit Vehicle');
    }
  }, [searchParams, plateNum, model, vehicleType, vehicleId]);
  

  const handleSubmit = () => {
    if (!plateNum || !model) {
      toast.error('Please fill in all fields.');
      return;
    }

    setIsLoading(true);
    const vehicleData = { plateNum, model, vehicleType };

    if (vehicleId) {
      toast.loading('Editing Vehicle...', { id: 'vehicleToast' });
      editVehicle(
        { vehicleObj: vehicleData, vehicleId },
        {
          onSettled: () => {
            setIsLoading(false);
            toast.dismiss('vehicleToast');
          },
        }
      );
    } else {
      toast.loading('Creating Vehicle...', { id: 'vehicleToast' });
      createVehicle(vehicleData, {
        onSettled: () => {
          setIsLoading(false);
          toast.dismiss('vehicleToast');
        },
      });
    }
  };

  return (
    <div className="mb-[48px] h-full flex justify-between flex-col">
      <HeroCard Detail={{ carName: model, plate: plateNum, type: vehicleType }} key={model} />

      <div>
        <label className="font-bold mb-2 mx-2 text-dark11" htmlFor="model">
          Model
        </label>
        <input
          id="model"
          type="text"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="w-full h-[56px] dark:bg-dark2 bg-light0 mb-7 rounded-[12px] px-[20px] py-[18px] outline-none"
          placeholder="Model"
          required
        />
      </div>
      <div className="flex gap-[24px] flex-grow">
        <div className="w-1/4">
          <label className="font-bold mb-2 mx-2 text-dark11" htmlFor="plateNum">
            Plate Number
          </label>
          <input
            id="plateNum"
            type="text"
            value={plateNum}
            onChange={(e) => setPlateNum(e.target.value)}
            className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] outline-none"
            placeholder="Plate Number"
            required
          />
        </div>
        <div className="w-3/4">
          <label className="font-bold mb-2 mx-2 text-dark11" htmlFor="vehicleType">
            Vehicle Type
          </label>
          <select
            id="vehicleType"
            value={vehicleType}
            onChange={(e) => setVehicleType(Number(e.target.value) as VehicleType)}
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
      <div className="mt-52">
        <CustomBT title={buttonTitle} onclick={handleSubmit} />
      </div>
    </div>
  );
};

export default VehicleForm;
