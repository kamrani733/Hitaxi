'use client';

import React from 'react';
import { AddressItem } from './address-item';
import { Spinner } from '@nextui-org/react';
import useGetAddresses from '@/app/core/services/hooks/address/useGetAddresses';

type AddressObjType = {
  id: string;
  addressName: string;
  addressDetail: string;
  placeId: string;
  lat: string;
  lng: string;
};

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
            lat={item.lat}
            lng={item.lng}
            isBottom={index !== Addresses.data.length - 1}
          />
        ))
      )}
    </div>
  );
}
