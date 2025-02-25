'use client';

import { useEffect } from 'react';
import ContentSection from './content-section';
import FooterSection from './footer-section';
import TopSection from './top-section';
import { useSearchParams } from 'next/navigation';
import { useGetDriverProfile } from '@/app/core/services/hooks/profile/useGetDriverProfile';

export default function Container() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const { DriverProfile } = useGetDriverProfile(id);

  return (
    <>
      <TopSection data={DriverProfile} />
      <ContentSection data={DriverProfile} />
      <FooterSection />
    </>
  );
}
