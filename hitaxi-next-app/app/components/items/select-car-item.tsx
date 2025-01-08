'use client';

import Image from 'next/image';
import { useTranslation } from 'react-i18next';

export const SelectCarCard = ({
  title,
  nearbies,
  status,
  img,
  value,
  id,
  set,
  code,
  selectedCarType,
}: {
  title: string;
  nearbies: number;
  value?: string;
  status?: boolean;
  img: string;
  id: number;
  code: number;
  set: (N: number) => void;
  selectedCarType: number;
}) => {
  return (
    <label htmlFor={`input_${id.toString()}`} className="cursor-pointer">
      <div className="w-full h-[80px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] flex px-[20px] py-[18px] justify-between items-center">
        <div className="flex items-center gap-[12px]">
          <Image src={img} width={50} height={50} alt="" />
          <div>
            <p className="text-[18px]">{title}</p>
            <p className="text-[14px]">{nearbies} nearbies</p>
          </div>
        </div>

        <div className="flex gap-[12px] items-center">
          {value && <span className="text-primary">{value}</span>}
          <input
            id={`input_${id.toString()}`}
            type="radio"
            name="lang"
            className="accent-primary w-[20px] h-[20px] cursor-pointer"
            onClick={() => set(code)}
            defaultChecked={code === selectedCarType ? true : false}
          />
        </div>
      </div>
    </label>
  );
};
