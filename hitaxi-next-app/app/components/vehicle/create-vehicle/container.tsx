'use client';

import React, { useState } from 'react';
import HeroCard from '../hero-card';

type CarType = {
  CarModel: string | null;
  PlateNumber: string | null;
  Type: string | null;
};

export default function Container() {
  const [CarObj, setCarObj] = useState<CarType>({
    CarModel: null,
    PlateNumber: null,
    Type: null,
  });

  return (
    <div>
      <HeroCard Detail={{ carName: CarObj.CarModel, plate: CarObj.PlateNumber, type: CarObj.Type }} />

      <h1 className="text-[18px] mb-[12px] mt-[24px] ml-1">Card Name</h1>
      <div className="w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px]">
        <input
          className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
          type="text"
          value={CarObj.CarModel ? CarObj.CarModel : ''}
          onChange={(e) => {
            setCarObj({ ...CarObj, CarModel: e.target.value });
          }}
          placeholder="Write your CarModel"
        />
      </div>

      <div className="flex justify-between gap-6">
        <div className="w-[70%]">
          <h1 className="text-[18px] mb-[12px] mt-[24px] ml-1">Plate Number</h1>
          <div className="w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px]">
            <input
              className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
              type="text"
              value={CarObj.PlateNumber ? CarObj.PlateNumber : ''}
              onChange={(e) => {
                setCarObj({ ...CarObj, PlateNumber: e.target.value });
              }}
              placeholder="Add your Plater Number"
            />
          </div>
        </div>
        <div className="w-[30%]">
          <h1 className="text-[18px] mb-[12px] mt-[24px] ml-1">Card Type</h1>
          <div className="w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px]">
            <input
              className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
              type="text"
              value={CarObj.Type ? CarObj.Type : ''}
              onChange={(e) => {
                setCarObj({ ...CarObj, Type: e.target.value });
              }}
              placeholder="Select"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
