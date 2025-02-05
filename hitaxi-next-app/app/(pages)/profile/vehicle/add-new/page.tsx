// app/profile/add-new/page.tsx
'use client';

import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/vehicle/create-vehicle/container';
import { useSearchParams } from 'next/navigation';
import React from 'react';

export default function AddNewVehiclePage() {
  const searchParams = useSearchParams();
  const plateNum = searchParams.get('plateNum') || '';
  const model = searchParams.get('model') || '';
  const vehicleType = searchParams.get('vehicleType') || '0';  

  return (
    <div>
      <Navbar title="Add Vehicle" hasChildNode />
      <Container plateNum={plateNum} model={model} vehicleType={vehicleType} />
    </div>
  );
}