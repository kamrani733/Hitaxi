'use client';

import React from 'react';

// Data
import Data from '@/app/config/mock/addresses.json';
import { AddressItem } from './address-item';
import useGetAddresses from '@/app/hooks/useGetAddresses';

export default function Container() {
  const { Addresses } = useGetAddresses();

  return (
    <div className="mt-[24px] flex flex-col gap-[24px]">
      {Data.map((item, index) => (
        <AddressItem
          key={item.id}
          description={item.description}
          title={item.title}
          isBottom={index !== Data.length - 1}
        />
      ))}
    </div>
  );
}
