'use client';
import React, { useState } from 'react';
import FloatingHeader from '@/app/components/overlays/FloatingHeader';
import LocationFab from '@/app/components/overlays/LocationFab';
import SlidingFab from '@/app/components/overlays/SlidingFab';
import SideNav from '@/app/components/navbars/SideNav';
import GoogleMap from '@/app/components/maps/GoogleMap';
import EnableLocationModal from '@/app/components/modals/enablelocation';
import LocationPermissionHandler from '@/app/components/permission_handlers/LocationPermissionHandler';
import LocationErrorBanner from '@/app/components/permission_handlers/LocationErrorBanner';
import LocationInput from '@/app/components/forms/locaion-input';
import SelectAddress from '@/app/components/forms/select-address';

const Home: React.FC = () => {
  const [isModalOpen, setModalOpen] = useState<boolean>(false);
  const [recenterView, setRecenterView] = useState<boolean>(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [isBannerVisible, setBannerVisible] = useState<boolean>(false);
  const [isLocationInputVisible, setLocationInputVisible] =
    useState<boolean>(true);
  const [from, setFrom] = useState({
    address: {
      name: '',
      description: '',
      id: '',
      lat: 0,
      lng: 0,
    },
  });

  const [destination, setDestination] = useState({
    address: {
      name: '',
      description: '',
      id: '',
      lat: 0,
      lng: 0,
    },
  });

  const handleNotNow = () => {
    console.log('User chose not to enable location; using default location');
    setLocation({ lat: 37.7749, lng: -122.4194 });
    setModalOpen(false);
  };

  const handleLocationClick = () => {
    if (location) {
      setLocation(location);
      setRecenterView(!recenterView);
    } else {
      const defaultLocation = { lat: 37.7749, lng: -122.4194 };
      setLocation(defaultLocation);
      setRecenterView(true);
    }
  };

  const toggleAddressInput = () => {
    setLocationInputVisible((prev) => !prev);
    console.log(isLocationInputVisible);
  };

  const handleSubmit = (toAddress: any, fromAddress: any) => {
    setFrom({
      address: {
        name: '',
        lat: 0,
        lng: 0,
        description: '',
        id: '',
      },
    });
    setDestination({ lat: toAddress.lat, lng: toAddress.lng });
  };
  return (
    <>
      <LocationPermissionHandler
        setLocation={setLocation}
        setModalOpen={setModalOpen}
        setBannerVisible={setBannerVisible}
      />
      <LocationErrorBanner
        isBannerVisible={isBannerVisible}
        setBannerVisible={setBannerVisible}
      />
      {isModalOpen && (
        <EnableLocationModal
          isOpen={isModalOpen}
          onEnableLocation={() => handleNotNow()}
          onNotNow={handleNotNow}
        />
      )}
      <GoogleMap
        recenterView={recenterView}
        location={location || { lat: 37.7749, lng: -122.4194 }}
      />

      <div className="h-screen flex flex-col items-center w-full max-w-screen-sm">
        <FloatingHeader />
        <div className="fixed bottom-36 flex-col flex justify-between w-full max-w-screen-sm px-4">
          <div className="self-end">
            <LocationFab onLocationClick={handleLocationClick} />
          </div>
          <div className="self-start">
            <SlidingFab />
          </div>
        </div>
      </div>

      <LocationInput
        toggleAddressInput={toggleAddressInput}
        isvisible={isLocationInputVisible}
      />
      <SelectAddress
        from={from}
        destination={destination}
        onSubmit={handleSubmit}
        toggleAddressInput={toggleAddressInput}
        isvisible={isLocationInputVisible}
      />

      <SideNav />
    </>
  );
};

export default Home;
