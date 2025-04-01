// app/profile/add-new/page.tsx
'use client';

import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/vehicle/create-vehicle/container';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/core/store/store';
import React from 'react';

export default function AddNewVehiclePage() {
  const selectedVehicle = useSelector((state: RootState) => state.vehicle.selectedVehicle);

  return (
    <div>
      <Navbar title={selectedVehicle ? 'Edit Vehicle' : 'Add Vehicle'} hasChildNode rootRouter="/profile/vehicle" />
      <Container />
    </div>
  );
}
