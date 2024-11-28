'use client';

import { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';

export const PaymentCard = ({
  title,
  status,
  img,
}: {
  title: string;
  status: boolean;
  img: ReactElement;
}) => {
  const { t } = useTranslation();

  return (
    <div className="w-full h-[80px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] flex px-[20px] py-[18px] justify-between items-center">
      <div className="flex items-center gap-[12px]">
        {img}
        <h1 className="text-[18px]">{title}</h1>
      </div>

      <span className="text-[#FEBB1B] font-[700] text-[17px]">
        {t('connected')}
      </span>
    </div>
  );
};
