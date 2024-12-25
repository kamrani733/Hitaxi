'use client';

import React from 'react';

type AddressObjType = {
  id: string;
  addressName: string;
  addressDetail: string;
  placeId: string;
  lat: string;
  lng: string;
};

import { AddressItem } from './address-item';
import { Spinner } from '@nextui-org/react';

type ContainerProps = {
  isLoading?: boolean;
  Addresses?: {
    data:
      | { id: string; addressName: string; addressDetail: string }[]
      | { message: string };
  };
};

export default function Container({ isLoading, Addresses }: ContainerProps) {
  const useGetAddresses = require('@/app/hooks/useGetAddresses').default;
  const hookData = useGetAddresses();
  const finalIsLoading = isLoading ?? hookData.isLoading;
  const finalAddresses = Addresses ?? hookData.Addresses;

  return (
    <div className="mt-[24px] flex flex-col gap-[24px] min-h-[300px]">
      {finalIsLoading ? (
        <Spinner className="m-auto" />
      ) : finalAddresses?.data.message ? (
        <h1 className="text-[18px] m-auto">{finalAddresses?.data.message}</h1>
      ) : (
        finalAddresses &&
        finalAddresses.data.map((item: AddressObjType, index: number) => (
          <AddressItem
            key={item.id}
            description={item.addressDetail}
            title={item.addressName}
            AddressId={item.id}
            isBottom={index !== finalAddresses.data.length - 1}
          />
        ))
      )}
    </div>
  );
}
