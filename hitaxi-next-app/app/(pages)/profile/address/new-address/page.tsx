'use client';

import CustomBT from '@/app/components/common/Button/CustomBT';
import Navbar from '@/app/components/layout/navbar';
import LogoutModal from '@/app/components/common/modal/LogoutModal';
import NewAddressModal from '@/app/components/modals/NewAddressModal';
import { useState } from 'react';

export default function Page() {
  const [openMobileModal, setOpenMobileModal] = useState<boolean>(true);
  return (
    <>
      <Navbar
        title="Add New Address"
        titleClassName="mt-1"
        hasChildNode
        moreOptionEnable
      />
      <div className="w-[200px] fixed bottom-[50px] left-1/2 transform -translate-x-1/2">
        <CustomBT
          onclick={() => {
            setOpenMobileModal(!openMobileModal);
          }}
          title="Address Detail"
        />
      </div>

      <NewAddressModal
        openMobileModal={openMobileModal}
        setOpenMobileModal={setOpenMobileModal}
      />
    </>
  );
}
