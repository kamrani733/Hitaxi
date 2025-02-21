import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/taxi-booking/driver-detail/container';
import React from 'react';

export default function page() {
  return (
    <div className="px-4">
      <Navbar title="Driver Details" titleClassName="mt-1" moreOptionEnable hasChildNode />
      <Container />
    </div>
  );
}
