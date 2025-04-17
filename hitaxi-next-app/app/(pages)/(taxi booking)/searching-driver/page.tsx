'use client';

import React from 'react';
import Logo from '@/public/svg/searching/logo.svg';
import MapPath from '@/public/svg/searching/map-path.svg';
import { PulsatingDots } from '@/app/components/taxi-booking/searching-driver/pulsating-dots';
import DragCancel from '@/app/components/taxi-booking/searching-driver/drag-cancel';
import ContentLoading from '@/app/components/taxi-booking/searching-driver/content-loading';
import Container from '@/app/components/taxi-booking/searching-driver/container';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useTranslation } from 'react-i18next';

export default function Page() {
  const { User, isLoading, isError } = useGetUser();
  const { t } = useTranslation('home');

  if (isLoading) {
    return (
      <div className="text-light1 font-bold text-3xl bg-dark1 h-screen w-full max-w-screen-sm flex items-center justify-center">
        {t('Loading...')}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-light1 font-bold text-3xl bg-dark1 h-screen w-full max-w-screen-sm flex items-center justify-center">
        {t('Error in Loading User Data.')}
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden relative px-3">
      <Container />
      <div className="flex items-center flex-col w-full gap-[8px]">
        <MapPath className="absolute top-[0px]" />
        <Logo className="relative mt-[20px]" />
        <span className="mt-[8px] text-[20px] relative flex gap-2 text-white">
          {t('Searching Ride')}
          <PulsatingDots />
        </span>
        <span className="text-[18px] relative flex gap-2 text-white">
          {t('This may take a few minutes')}
          <PulsatingDots />
        </span>
        <div className="absolute left-0 right-0 bottom-0 top-[380px] m-auto">
          <ContentLoading profileImageUrl={User?.profileImageUrl} />
        </div>
        <div className="absolute bottom-3">
          <DragCancel />
        </div>
      </div>
    </div>
  );
}
