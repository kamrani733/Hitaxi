import TopSection from '@/app/components/driver-detail/top-section';
import Navbar from '@/app/components/layout/navbar';
import React from 'react';

export default function page() {
  return (
    <>
      <Navbar
        title="Driver Details"
        titleClassName="mt-1"
        moreOptionEnable
        hasChildNode
      />
      <TopSection />
    </>
  );
}
