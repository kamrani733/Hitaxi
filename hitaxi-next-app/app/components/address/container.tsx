'use client';

import React, { useEffect } from 'react';

type AddressObjType = {
  id: string;
  addressName: string;
  addressDetail: string;
  placeId: string;
  lat: string;
  lng: string;
};

// Data
import Data from '@/app/config/mock/addresses.json';
import { AddressItem } from './address-item';
import useGetAddresses from '@/app/hooks/useGetAddresses';
import { Spinner } from '@nextui-org/react';

export default function Container() {
  const { Addresses, isLoading } = useGetAddresses();

  return (
    <div className="mt-[24px] flex flex-col gap-[24px] min-h-[300px]">
      {isLoading ? (
        <Spinner className="m-auto" />
      ) : Addresses?.data.message ? (
        <h1 className="text-[18px] m-auto">{Addresses?.data.message}</h1>
      ) : (
        Addresses &&
        Addresses.data.map((item: AddressObjType, index: Number) => (
          <AddressItem
            key={item.id}
            description={item.addressDetail}
            title={item.addressName}
            AddressId={item.id}
            isBottom={index !== Addresses.data.length - 1}
          />
        ))
      )}
    </div>
  );
}
