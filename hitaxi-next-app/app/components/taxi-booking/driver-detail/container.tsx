'use client';

import { useEffect } from 'react';
import ContentSection from './content-section';
import FooterSection from './footer-section';
import TopSection from './top-section';
import { useSearchParams } from 'next/navigation';
import { useGetDriverProfile } from '@/app/core/services/hooks/profile/useGetDriverProfile';
import { Spinner } from '@nextui-org/react';

export default function Container() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const { DriverProfile, isLoading } = useGetDriverProfile(id);

  if (isLoading)
    return (
      <div className="flex items-center gap-3 justify-center mt-[200px]">
        <h2 className="text-[20px]">Loading Driver Infrormation</h2> <Spinner />
      </div>
    );

  return (
    <>
      <TopSection data={DriverProfile} />
      <ContentSection data={DriverProfile} />
      <FooterSection />
    </>
  );
}
