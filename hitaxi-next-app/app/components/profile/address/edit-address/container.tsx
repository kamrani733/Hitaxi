'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/app/components/layout/navbar';
import CustomLocation from '@/app/components/maps/custom-location';
import { Address } from '@/app/core/types/Address.type';
import EditAddressModal from '@/app/components/modals/edit-address-modal';

export default function Container() {
  const searchParams = useSearchParams();
  const [openMobileModal, setOpenMobileModal] = useState<boolean>(false);
  const [AddressObj, setAddressObj] = useState<Address | undefined>(undefined);
  const [AddressId, setAddressId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const addressParam = searchParams.get('address');
    const addressIdParam = searchParams.get('addressId');

    if (addressParam && addressIdParam) {
      try {
        const parsedAddress = JSON.parse(decodeURIComponent(addressParam));
        setAddressObj({
          id: parsedAddress.AddressId,
          lat: parsedAddress.lat,
          lng: parsedAddress.lng,
          name: parsedAddress?.title || '',
          description: parsedAddress?.description || '',
        });
        setAddressId(addressIdParam);
      } catch (error) {
        console.error('Error parsing address:', error);
      }
    }
  }, [searchParams]);

  const handleAddAddressComplete = (Address: Address) => {
    setAddressObj((prevAddress) => ({
      id: Address.id,
      lat: Address.lat,
      lng: Address.lng,
      name: prevAddress?.name || '',
      description: prevAddress?.description || '',
    }));
    setOpenMobileModal(true);
  };

  return (
    <>
      <Navbar title="Edit Address" titleClassName="mt-1" hasChildNode moreOptionEnable />
      {AddressObj && <CustomLocation address={AddressObj} onComplete={handleAddAddressComplete} />}
      <EditAddressModal
        AddressObj={AddressObj}
        AddressId={AddressId}
        openMobileModal={openMobileModal}
        setOpenMobileModal={setOpenMobileModal}
      />
    </>
  );
}
