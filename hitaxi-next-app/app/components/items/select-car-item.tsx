'use client';

import { Spinner } from "@heroui/react";
import Image from 'next/image';
import { useEffect } from 'react';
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
  prices,
  setSelectedCost,
}: {
  setSelectedCost: (e: number) => void;
  prices?: { standard: number; comfort: number; business: number; minibus: number; tripId?: boolean };
  title: 'Standard' | 'Comfort' | 'Business' | 'Minibus';
  nearbies: number;
  value?: string;
  status?: boolean;
  img: string;
  id: number;
  code: number;
  set: (N: number) => void;
  selectedCarType: number;
}) => {
  const PricesUpdated: { Standard: number; Comfort: number; Business: number; Minibus: number } | undefined =
    prices && {
      Standard: prices?.standard,
      Comfort: prices?.comfort,
      Business: prices?.business,
      Minibus: prices?.minibus,
    };

  const { t } = useTranslation();

  return (
    <label htmlFor={`input_${id.toString()}`} className="cursor-pointer">
      <div className="w-full h-[80px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] flex px-[20px] py-[18px] justify-between items-center">
        <div className="flex items-center gap-[12px]">
          <Image src={img} width={50} height={50} alt="" />
          <div>
            <p className="text-[18px]">{title}</p>
            <p className="text-[14px]">{nearbies} {t('nearbies')}</p>
          </div>
        </div>

        <div className="flex gap-[12px] items-center">
          {prices?.tripId ? (
            <span className="text-primary">₴ {PricesUpdated && PricesUpdated[title]}</span>
          ) : (
            <Spinner />
          )}

          <input
            id={`input_${id.toString()}`}
            type="radio"
            name="lang"
            className="accent-primary w-[20px] h-[20px] cursor-pointer"
            onClick={() => {
              set(code);
              PricesUpdated && setSelectedCost(PricesUpdated[title]);
            }}
            defaultChecked={code === selectedCarType ? true : false}
          />
        </div>
      </div>
    </label>
  );
};
