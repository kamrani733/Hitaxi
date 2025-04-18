'use client';
import React, { useState, useEffect } from 'react';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { useCreateVehicle } from '@/app/core/services/hooks/vehicle/useCreateVehicle';
import { useEditVehicle } from '@/app/core/services/hooks/vehicle/useEditVehicle';
import { VehicleType } from '@/app/core/types/Vehicle.type';
import toast from 'react-hot-toast';
import HeroCard from '../hero-card';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store';
import Navbar from '@/app/components/layout/navbar';
import { useTranslation } from 'react-i18next';

const VehicleForm = () => {
  const selectedVehicle = useSelector((state: RootState) => state.vehicle.selectedVehicle);

  const [plateNum, setPlateNum] = useState('');
  const [model, setModel] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>(VehicleType.Sedan);
  const [vehicleStatus, setVehicleStatus] = useState<number>(2);
  const [vehicleId, setVehicleId] = useState('');
  const [imageAddress, setImageAddress] = useState<string | null>();
  const [buttonTitle, setButtonTitle] = useState('Save Vehicle');
  const { t } = useTranslation('profile');

  const { mutate: createVehicle } = useCreateVehicle();
  const { mutate: editVehicle } = useEditVehicle();

  useEffect(() => {
    if (selectedVehicle) {
      setPlateNum(selectedVehicle.plateNum);
      setModel(selectedVehicle.model);
      setVehicleType(selectedVehicle.vehicleType);
      setVehicleStatus(selectedVehicle.status);
      setVehicleId(selectedVehicle.id);
      setImageAddress(selectedVehicle.vehicleImgUrl);
      setButtonTitle('Edit Vehicle');
    }
  }, [selectedVehicle, t]);

  const handleSubmit = () => {
    if (!plateNum || !model) {
      toast.error(t('Please fill in all fields.'));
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
    <>
      <Navbar
        title={selectedVehicle ? t('Edit Vehicle') : t('Add Vehicle')}
        hasChildNode
        rootRouter="/profile/vehicle"
      />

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
            {t('Model')}
          </label>
          <input
            id="model"
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full h-[56px] mt-2 dark:bg-dark2 bg-light0 mb-7 rounded-[12px] px-[20px] py-[18px] outline-none"
            placeholder={t('Model')}
            required
          />
        </div>

        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="font-bold mx-2 text-dark11" htmlFor="plateNum">
              {t('Plate Number')}
            </label>
            <input
              id="plateNum"
              type="text"
              value={plateNum}
              onChange={(e) => setPlateNum(e.target.value)}
              className="w-full h-[56px] dark:bg-dark2 bg-light0 mt-2 rounded-[12px] px-[20px] py-[18px] outline-none"
              placeholder={t('Plate Number')}
              required
            />
          </div>
          <div className="w-1/2">
            <label className="font-bold mx-2 text-dark11" htmlFor="vehicleType">
              {t('Vehicle Type')}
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
          <CustomBT title={t(buttonTitle)} onclick={handleSubmit} />
        </div>
      </div>
    </>
  );
};

export default VehicleForm;
