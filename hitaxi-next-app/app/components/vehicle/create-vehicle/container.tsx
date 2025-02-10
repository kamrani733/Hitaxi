'use client';
import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { useCreateVehicle } from '@/app/hooks/useCreateVehicle';
import { useEditVehicle } from '@/app/hooks/useEditVehicle';
import { getItem } from '@/app/core/utils/storage.service';
import { VehicleType } from '@/app/core/types/Vehicle.type';
import toast from 'react-hot-toast';

const VehicleForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [plateNum, setPlateNum] = useState('');
  const [model, setModel] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>(VehicleType.Sedan);
  const [vehicleId, setVehicleId] = useState('');
  const [buttonTitle, setButtonTitle] = useState('');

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

    if (plateNumFromQuery) {
      setPlateNum(plateNumFromQuery || '');
      setModel(modelFromQuery || '');
      setVehicleId(vehicleIdFromQuery || '');
      setVehicleType(Number(vehicleTypeFromQuery) as VehicleType);
      setButtonTitle('Edit Vehicle');
    } else {
      setButtonTitle('Save Vehicle');
    }
  }, [searchParams]);

  const handleSubmit = async () => {
    if (!plateNum || !model) {
      toast.error(`Please fill in all fields.`);
      return;
    }

    const vehicleData = { plateNum, model, vehicleType };

    if (searchParams.get('plateNum')) {
      editVehicle({ vehicleObj: vehicleData, vehicleId });
    } else {
      createVehicle(vehicleData);
    }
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
            placeholder="Plate Number"
            required
          />
        </div>
        <div>
          <input
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] outline-none"
            placeholder="Model"
            required
          />
        </div>
        <div>
          <select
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
        <CustomBT
          title={isCreating || isEditing ? 'Saving Vehicle...' : buttonTitle}
          onclick={handleSubmit}
          disabled={isCreating || isEditing}
        />
      </div>
    </div>
  );
};

export default VehicleForm;
