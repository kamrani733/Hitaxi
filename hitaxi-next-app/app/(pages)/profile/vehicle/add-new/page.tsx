import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/vehicle/create-vehicle/container';
import React from 'react';

export default function page() {
  return (
    <div>
      <Navbar title="Add Vehicle" hasChildNode />
      <Container />
    </div>
  );
}
