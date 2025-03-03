// app/profile/add-new/page.tsx
'use client';

import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/vehicle/create-vehicle/container';
import { useSearchParams } from 'next/navigation';
import React from 'react';

export default function AddNewVehiclePage() {
  const searchParams = useSearchParams();
  const model = searchParams.get('model') || '';

  return (
    <div>
      <Navbar title={model ? 'Edit Vehicle' : 'Add Vehicle'} hasChildNode rootRouter="/profile/vehicle" />
      <Container />
    </div>
  );
}
