'use client';

import { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';

export const PaymentMethodCard = ({
  title,
  status,
  img,
  value,
  id,
}: {
  title: string;
  value?: string;
  status: boolean;
  img: ReactElement;
  id: number;
}) => {
  const { t } = useTranslation('home');
  return (
    <label htmlFor={`input_${id.toString()}`} className="cursor-pointer">
      <div className="w-full h-[80px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] flex px-[20px] py-[18px] justify-between items-center">
        <div className="flex items-center gap-[12px]">
          {img}
          <h1 className="text-[18px]">{t(title)}</h1>
        </div>

        <div className="flex gap-[12px] items-center">
          {value && <span className="text-primary">{value}</span>}
          <input
            id={`input_${id.toString()}`}
            type="radio"
            name="lang"
            className="accent-primary w-[20px] h-[20px] cursor-pointer"
            defaultChecked={true}
          />
        </div>
      </div>
    </label>
  );
};
