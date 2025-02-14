import React from 'react';

import CustomBT from '@/app/components/common/Button/Custom-BT';
import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/address/container';

export default function page() {
  return (
    <>
      <Navbar
        title="Address"
        titleClassName="mt-1"
        hasChildNode
        moreOptionEnable
      />

      <Container />

      <CustomBT title="Add New Address" link="/profile/address/new-address" />
    </>
  );
}
