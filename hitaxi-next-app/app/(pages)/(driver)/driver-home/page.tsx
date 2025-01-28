'use client';
import React, { useEffect, useState, useRef, Suspense, useMemo } from 'react';
import FloatingHeader from '@/app/components/overlays/floating-header';
import LocationFab from '@/app/components/overlays/location-fab';
import SlidingFab from '@/app/components/overlays/sliding-fab';
import SideNav from '@/app/components/navbars/side-nav';
import GoogleMap from '@/app/components/maps/google-map';
import EnableLocationModal from '@/app/components/modals/enable-location';
import LocationPermissionHandler from '@/app/components/permission-handlers/location-permission-handler';
import LocationErrorBanner from '@/app/components/permission-handlers/location-error-banner';
import LocationInput from '@/app/components/forms/locaion-input';
import SelectAddressInput from '@/app/components/forms/select-address-input';
import { useMap } from '@/app/components/providers/MapProvider.client'; // Adjust the path as needed
import RouteModal from '@/app/components/modals/route-modal';
import SendStatus from '@/app/components/driver-home/send-status';

const Home: React.FC = () => {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true); // Ensure client-side only logic
  }, []);

  const [isModalEnableLocationOpen, setEnableLocationModalOpen] = useState<boolean>(false);
  const { googleMapsService, setRouteMarker, updateAddresses, fromAddress, toAddress } = useMap(); // Access the GoogleMapsService from context
  const [isMapModalOpen, setMapModalOpen] = useState<boolean>(false);
  const [recenterView, setRecenterView] = useState<boolean>(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isBannerVisible, setBannerVisible] = useState<boolean>(false);

  const handleNotNow = () => {
    if (!navigator.geolocation) {
      console.error('Geolocation is not supported by this browser.');
      setEnableLocationModalOpen(true); // Show modal if geolocation is unavailable
      return;
    } else {
      setEnableLocationModalOpen(false);
    }
  };

  const handleLocationClick = () => {
    if (!navigator.geolocation) {
      console.error('Geolocation is not supported by this browser.');
      setEnableLocationModalOpen(true); // Show modal if geolocation is unavailable
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const newLocation = { lat: latitude, lng: longitude };
        setLocation(newLocation);
        setRecenterView(!recenterView);
        updateAddresses(
          {
            lat: newLocation.lat.toString(),
            lng: newLocation.lng.toString(),
            name: 'Current Location',
            id: 'current-id',
            description: 'This is where you are',
            distance: 0,
          },
          toAddress
        );
      },
      (error) => {
        console.error('Error retrieving location:', error.message);
        setEnableLocationModalOpen(true); // Show modal if permission is denied
      }
    );
  };

  return (
    <>
      {/* <Suspense fallback={<div>Loading Map...</div>}>
        <LocationPermissionHandler
          setLocation={setLocation}
          setModalOpen={setEnableLocationModalOpen}
          setBannerVisible={setBannerVisible}
        />
        <LocationErrorBanner isBannerVisible={isBannerVisible} setBannerVisible={setBannerVisible} />
        {isModalEnableLocationOpen && (
          <EnableLocationModal
            isOpen={isModalEnableLocationOpen}
            onEnableLocation={() => handleNotNow()}
            onNotNow={handleNotNow}
          />
        )}

        <GoogleMap recenterView={recenterView} location={location} />
      </Suspense> */}
      <SendStatus />
      <SideNav />
    </>
  );
};

export default Home;
