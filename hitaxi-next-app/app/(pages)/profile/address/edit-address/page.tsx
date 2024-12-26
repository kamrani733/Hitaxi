'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation'; // Use useSearchParams for query params
import Navbar from '@/app/components/layout/navbar';
import CustomLocation from '@/app/components/maps/custom-location';
import NewAddressModal from '@/app/components/modals/new-address-modal';
import { Address } from '@/app/core/types/Address.type';
import EditAddressModal from '@/app/components/modals/edit-address-modal';

export default function Page() {
  const searchParams = useSearchParams(); // Get search params from the URL
  const [openMobileModal, setOpenMobileModal] = useState<boolean>(false);
  const [AddressObj, setAddressObj] = useState<Address | undefined>(undefined);
  const [AddressId, setAddressId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const addressParam = searchParams.get('address'); // Get the 'address' query param
    const addressIdParam = searchParams.get('addressId'); // Get the 'addressId' query param

    if (addressParam && addressIdParam) {
      try {
        // Parse the address object from the query string
        const parsedAddress = JSON.parse(decodeURIComponent(addressParam));
        setAddressObj({
          id: parsedAddress.AddressId, // Update the id
          lat: parsedAddress.lat, // Update the lat
          lng: parsedAddress.lng, // Update the lng
          name: parsedAddress?.title || '', // Default to empty string if name is undefined
          description: parsedAddress?.description || '', // Default to empty string if description is undefined
        });
        setAddressId(addressIdParam); // Set the AddressId separately
      } catch (error) {
        console.error('Error parsing address:', error);
      }
    }
  }, [searchParams]); // Dependency on searchParams to re-run on URL change

  const handleAddAddressComplete = (Address: Address) => {
    // Update the state with the new Address object, providing default empty strings if name or description are undefined
    setAddressObj((prevAddress) => ({
      id: Address.id, // Update the id
      lat: Address.lat, // Update the lat
      lng: Address.lng, // Update the lng
      name: prevAddress?.name || '', // Default to empty string if name is undefined
      description: prevAddress?.description || '', // Default to empty string if description is undefined
    }));
    setOpenMobileModal(true);
  };

  return (
    <Suspense>
      <Navbar
        title="Edit Address"
        titleClassName="mt-1"
        hasChildNode
        moreOptionEnable
      />
      {AddressObj && (
        <CustomLocation
          address={AddressObj}
          onComplete={handleAddAddressComplete}
        />
      )}
      <EditAddressModal
        AddressObj={AddressObj}
        AddressId={AddressId} // Passing the AddressId separately
        openMobileModal={openMobileModal}
        setOpenMobileModal={setOpenMobileModal}
      />
    </Suspense>
  );
}
