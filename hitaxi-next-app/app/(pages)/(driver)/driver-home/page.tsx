'use client';
import React, { useEffect, useState, useRef, Suspense, useMemo } from 'react';
import LocationFab from '@/app/components/overlays/location-fab';
import SideNav from '@/app/components/navbars/side-nav';
import GoogleMap from '@/app/components/maps/google-map';
import EnableLocationModal from '@/app/components/modals/enable-location';
import LocationPermissionHandler from '@/app/components/permission-handlers/location-permission-handler';
import LocationErrorBanner from '@/app/components/permission-handlers/location-error-banner';
import { useMap } from '@/app/components/providers/MapProvider.client'; // Adjust the path as needed
import SendStatus from '@/app/components/driver-home/send-status';

const Home: React.FC = () => {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true); // Ensure client-side only logic
  }, []);

  const [isModalEnableLocationOpen, setEnableLocationModalOpen] = useState<boolean>(false);
  const { googleMapsService, setRouteMarker, updateAddresses, fromAddress, toAddress } = useMap(); // Access the GoogleMapsService from context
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
      <Suspense fallback={<div>Loading Map...</div>}>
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
        <div className="h-screen flex flex-col items-center w-full max-w-screen-sm">
          <div className="fixed bottom-36 flex-col flex justify-between w-full max-w-screen-sm px-4">
            <div className="self-end">
              <LocationFab onLocationClick={handleLocationClick} />
            </div>
          </div>
        </div>
      </Suspense>
      <SendStatus />
      <SideNav />
    </>
  );
};

export default Home;
