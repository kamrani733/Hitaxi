import ContentSection from '@/app/components/taxi-booking/driver-detail/content-section';
import FooterSection from '@/app/components/taxi-booking/driver-detail/footer-section';
import TopSection from '@/app/components/taxi-booking/driver-detail/top-section';
import Navbar from '@/app/components/layout/navbar';
import React from 'react';

export default function page() {
  return (
    <div className="px-4">
      <Navbar title="Driver Details" titleClassName="mt-1" moreOptionEnable hasChildNode />
      <TopSection />
      <ContentSection />
      <FooterSection />
    </div>
  );
}
