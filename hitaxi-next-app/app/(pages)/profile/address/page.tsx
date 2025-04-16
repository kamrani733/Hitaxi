'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';

import CustomBT from '@/app/components/common/Button/Custom-BT';
import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/address/container';

export default function Page() {
  const { t } = useTranslation('profile');

  return (
    <>
      <Navbar title={t('Address')} titleClassName="mt-1" hasChildNode moreOptionEnable rootRouter="/profile" />
      <Container />
      <CustomBT title={t('Add New Address')} link="/profile/address/new-address" />
    </>
  );
}
