'use client';

import { useEffect } from 'react';
import ContentSection from './content-section';
import FooterSection from './footer-section';
import TopSection from './top-section';
import { useSearchParams } from 'next/navigation';
import { useDriver } from '@/app/core/services/hooks/profile/useDriver';

export default function Container() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const { data } = useDriver(id);

  return (
    <>
      <TopSection data={data} />
      <ContentSection />
      <FooterSection />
    </>
  );
}
