'use client';

import CustomBT from '@/app/components/common/Button/Custom-BT';
import Navbar from '@/app/components/layout/navbar';
import LogoutModal from '@/app/components/common/modal/logout-modal';
import NewAddressModal from '@/app/components/modals/new-address-modal';
import { useEffect, useState } from 'react';
import { useMap } from '@/app/hooks/MapProvider.client';
import CustomLocation from '@/app/components/maps/custom-location';
import { Address } from '@/app/core/types/Address.type';

export default function Page() {
  const [openMobileModal, setOpenMobileModal] = useState<boolean>(false);
  const { selectedLocation, googleMapsService, getCurrentLocation } = useMap();
  const [AddressObj, setAddressObj] = useState<Address>();
  const handleAddAddressComplete = (Address: Address) => {
    setAddressObj(Address);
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
      {selectedLocation && (
        <CustomLocation
          address={selectedLocation}
          // {
          //   description: 'test',
          //   id: 'ChIJAYOxmJABjj8RLwjE-0GX6C0',
          //   lat: '35.689391528208176',
          //   lng: '51.41684576869011',
          //   name: 'Tehran Province',
          // }
          onComplete={handleAddAddressComplete}
        />
      )}
      <NewAddressModal
        AddressObj={AddressObj}
        openMobileModal={openMobileModal}
        setOpenMobileModal={setOpenMobileModal}
      />
    </>
  );
}
