'use client';

import { RootState } from '@/app/lib/store';
import { Spinner } from '@heroui/react';
import Image from 'next/image';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

type titleType = 'Standard' | 'Comfort' | 'Business' | 'Minibus';

interface PropsType {
  setSelectedCost: (e: number) => void;
  prices?: { standard: number; comfort: number; business: number; minibus: number; tripId?: boolean };
  title: titleType;
  nearbies: number;
  value?: string;
  status?: boolean;
  img: string;
  id: number;
  code: number;
  set: (N: number) => void;
  selectedCarType: number;
}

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
}: PropsType) => {
  const pricesUpdated = prices && {
    Standard: prices?.standard,
    Comfort: prices?.comfort,
    Business: prices?.business,
    Minibus: prices?.minibus,
  };

  const { t } = useTranslation('home');

  return (
    <label htmlFor={`input_${id.toString()}`} className="cursor-pointer">
      <div className="w-full h-[80px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] flex px-[20px] py-[18px] justify-between items-center">
        <div className="flex items-center gap-[12px]">
          <Image src={img} width={50} height={50} alt="" />
          <div>
            <p className="text-[18px]">{t(title)}</p>
            <p className="text-[14px]">
              {nearbies} {t('nearbies')}
            </p>
          </div>
        </div>

        <div className="flex gap-[12px] items-center">
          {prices?.tripId ? <Price pricesUpdated={pricesUpdated} title={title} /> : <Spinner />}

          <input
            id={`input_${id.toString()}`}
            type="radio"
            name="lang"
            className="accent-primary w-[20px] h-[20px] cursor-pointer"
            onClick={() => {
              set(code);
              pricesUpdated && setSelectedCost(pricesUpdated[title]);
            }}
            defaultChecked={code === selectedCarType ? true : false}
          />
        </div>
      </div>
    </label>
  );
};

const Price = ({ pricesUpdated, title }: { title: titleType; pricesUpdated: any }) => {
  const promos = useSelector((state: RootState) => state.TripInformations.promos);

  const ApplyDiscount = (price: number, discount: number) => {
    return ((+price * (100 - discount)) / 100).toFixed(2);
  };

  if (promos.length > 0)
    return (
      <>
        <del className="text-gray-500">₴ {pricesUpdated && pricesUpdated[title]}</del>
        <span className="text-primary">₴ {ApplyDiscount(pricesUpdated[title], promos[0].offPercentage)}</span>
      </>
    );
  return <span className="text-primary">₴ {pricesUpdated && pricesUpdated[title]}</span>;
};
