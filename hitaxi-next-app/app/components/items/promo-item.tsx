'use client';

import { PromoType } from '@/app/core/types/promos.type';
import Image from 'next/image';

export const PromoCard = ({
  PromoObj,
  handleSelectPromo,
}: {
  PromoObj: PromoType;
  handleSelectPromo: (PromoObj: PromoType) => void;
}) => {
  return (
    <label
      htmlFor={`input_${PromoObj.id.toString()}`}
      className="cursor-pointer"
      onClick={() => handleSelectPromo(PromoObj)}
    >
      <div className="w-full h-[100px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] flex px-[20px] py-[18px] justify-between items-center">
        <div className="flex items-center gap-[18px]">
          <Image src="/svg/promo/promo40.svg" width={70} height={70} alt="" />
          <div>
            <p className="text-[18px] font-bold">{`Special ${PromoObj.offPercentage}% off`}</p>
            <p className="text-[14px] mt-2">{PromoObj.code}</p>
          </div>
        </div>

        <div className="flex gap-[12px] items-center">
          <input
            id={`input_${PromoObj.id.toString()}`}
            type="radio"
            name="lang"
            className="accent-primary w-[20px] h-[20px] cursor-pointer"
          />
        </div>
      </div>
    </label>
  );
};
