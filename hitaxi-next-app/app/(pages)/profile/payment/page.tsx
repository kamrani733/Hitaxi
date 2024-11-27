import Navbar from '@/app/components/layout/navbar';

import { PaymentOptions } from '@/app/core/constants/payment-options';

import { ReactElement } from 'react';
import Link from 'next/link';
import CustomBT from '@/app/components/common/Button/custom-BT';

const Item = ({
  title,
  status,
  img,
}: {
  title: string;
  status: boolean;
  img: ReactElement;
}) => {
  return (
    <div className="w-full h-[80px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] flex px-[20px] py-[18px] justify-between items-center">
      <div className="flex items-center gap-[12px]">
        {img}

        <h1 className="text-[18px]">{title}</h1>
      </div>

      <span className="text-[#FEBB1B] font-[700] text-[17px]">
        {status ? 'connected' : 'not connected'}
      </span>
    </div>
  );
};

export default function page() {
  return (
    <div>
      <Navbar
        title="Payment"
        titleClassName="mt-1"
        hasChildNode
        moreOptionEnable
      />
      <div className="flex flex-col gap-[24px] mt-[22px]">
        {PaymentOptions.map((item, index) => (
          <Item
            title={item.title}
            status={item.status}
            img={item.img}
            key={index}
          />
        ))}
      </div>

      <CustomBT title="Add New Card" link="/profile/payment/new-card" />
    </div>
  );
}
