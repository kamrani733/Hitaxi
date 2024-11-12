'use client';
import React, { useEffect, useState, useRef } from 'react';
import FloatingHeader from '@/app/components/overlays/FloatingHeader';
import LocationFab from '@/app/components/overlays/LocationFab';
import SlidingFab from '@/app/components/overlays/SlidingFab';
import SideNav from '@/app/components/navbars/SideNav';
import GoogleMap from '@/app/components/maps/GoogleMap';
import EnableLocationModal from '@/app/components/modals/enablelocation';
import LocationPermissionHandler from '@/app/components/permission_handlers/LocationPermissionHandler';
import LocationErrorBanner from '@/app/components/permission_handlers/LocationErrorBanner';
import LocationInput from '@/app/components/forms/locaion-input';
import SelectAddressInput from '@/app/components/forms/select-address-input';
import { useMap } from '@/app/contex/MapProvider.client'; // Adjust the path as needed
import { useSearchParams } from 'next/navigation';

const Home: React.FC = () => {
  const [isModalOpen, setModalOpen] = useState<boolean>(false);
  const { googleMapsService, setRouteMarker } = useMap(); // Access the GoogleMapsService from context
  const searchParams = useSearchParams();
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const name = searchParams.get('name');

  console.log('Location from query:', { lat, lng, name });
  console.log('Location from query:', { lat, lng, name });

  const [recenterView, setRecenterView] = useState<boolean>(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(
    null
  );

  const [toAddress, setToAddress] = useState<any>(null);
  const [fromAddress, setFromAddress] = useState<any>(null);

  const [isBannerVisible, setBannerVisible] = useState<boolean>(false);
  const [isLocationInputVisible, setLocationInputVisible] =
    useState<boolean>(true);

  const handleNotNow = () => {
    console.log('User chose not to enable location; using default location');
    setLocation({ lat: 37.7749, lng: -122.4194 });
    setModalOpen(false);
  };

  const handleLocationClick = () => {
    if (location) {
      setLocation(location);
      setRecenterView(!recenterView);
      setFromAddress(location);
    } else {
      const defaultLocation = { lat: 37.7749, lng: -122.4194 };
      setLocation(defaultLocation);
      setRecenterView(true);
    }
  };

  const toggleAddressInput = () => {
    setLocationInputVisible((prev) => !prev);
    if (location) {
      setFromAddress(location);
    }
  };

  const handleSubmit = async (toAddress: any, fromAddress: any) => {
    setLocationInputVisible(true);
    setToAddress(toAddress);
    setFromAddress(fromAddress);

    if (googleMapsService) {
      if (setRouteMarker) {
        await setRouteMarker(fromAddress, toAddress); // Call setMarker if it's available
      } else {
        console.error('setMarker function is not available');
      }
    } else {
      console.error('Google Maps Service is not initialized');
    }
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

      {!isLocationInputVisible && (
        <SelectAddressInput
          toggleAddressInput={toggleAddressInput}
          fromAddressdefault={fromAddress}
          onSubmit={handleSubmit}
        />
      )}

      <SideNav />
    </>
  );
};

export default Home;
