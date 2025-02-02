'use client';

import React from 'react';
import CustomBT from '../common/Button/Custom-BT';
import { ItemCard } from './item-card';
import { useGetVehicle } from '@/app/hooks/useVehicle';

export default function Container() {
  const { vehicle, isLoading, isError, error } = useGetVehicle();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error: {error?.message}</div>;
  }

  return (
    <div>
      {vehicle ? (
        <ItemCard ItemObj={vehicle} isBottom />
      ) : (
        <div>No vehicle data found.</div>
      )}
      <CustomBT title="Add New Vehicle" link="/profile/vehicle/add-new" />
    </div>
  );
}