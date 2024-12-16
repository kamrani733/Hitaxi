'use client';

import CustomBT from '@/app/components/common/Button/Custom-BT';
import Navbar from '@/app/components/layout/navbar';
import LogoutModal from '@/app/components/common/modal/logout-modal';
import NewAddressModal from '@/app/components/modals/new-address-modal';
import { useEffect, useState } from 'react';
import { useMap } from '@/app/hooks/MapProvider.client';
import CustomLocation from '@/app/components/maps/custom-location';
type Address = {
  name: string;
  description: string;
  lat: string;
  lng: string;
  id: string;
};
export default function Page() {
  const [openMobileModal, setOpenMobileModal] = useState<boolean>(false);
  const { selectedLocation, googleMapsService, getCurrentLocation } = useMap();
  const handleAddAddressComplete = (Address: Address) => {
    setOpenMobileModal(true);
  };
  useEffect(() => {
    if (!googleMapsService) return;
    if (!selectedLocation) getCurrentLocation();
  }, [getCurrentLocation, googleMapsService, selectedLocation]);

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
      {selectedLocation && (
        <CustomLocation
          address={selectedLocation}
          onComplete={handleAddAddressComplete}
        />
      )}
      <NewAddressModal
        openMobileModal={openMobileModal}
        setOpenMobileModal={setOpenMobileModal}
      />
    </>
  );
}
