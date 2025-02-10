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
import { useSearchParams } from 'next/navigation';
import DriverNotFound from '@/app/components/searching-driver/driver-not-found';
import CheckStepScript from '@/app/components/common/check-step-script';

const SearchParamsHandler: React.FC<{
  onParamDetected: (param: string | null) => void;
}> = ({ onParamDetected }) => {
  const searchParams = useSearchParams();
  const paramName = searchParams.get('name');

  useEffect(() => {
    onParamDetected(paramName); // Notify parent about the detected parameter
  }, [paramName, onParamDetected]);

  return null;
};

const Home: React.FC = () => {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true); // Ensure client-side only logic
  }, []);
  const handleParamDetected = (param: string | null) => {
    if (param) {
      setMapModalOpen(true);
    }
  };

  const [isModalEnableLocationOpen, setEnableLocationModalOpen] = useState<boolean>(false);
  const { googleMapsService, setRouteMarker, updateAddresses, fromAddress, toAddress } = useMap(); // Access the GoogleMapsService from context

  const [isMapModalOpen, setMapModalOpen] = useState<boolean>(false);

  const [recenterView, setRecenterView] = useState<boolean>(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [showRouteModalHome, setShowRouteModalHome] = useState(false);
  const [isBannerVisible, setBannerVisible] = useState<boolean>(false);
  const [isLocationInputVisible, setLocationInputVisible] = useState<boolean>(true);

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

  const toggleAddressInput = () => {
    setLocationInputVisible((prev) => !prev);
    if (location) {
      updateAddresses(
        {
          lat: location.lat.toString(),
          lng: location.lng.toString(),
          name: 'Current Location',
          id: 'current-id',
          description: 'This is where you are',
          distance: 0,
        },
        toAddress
      );
    }
  };

  const handleSubmit = async () => {
    setLocationInputVisible(true);

    if (!toAddress || !fromAddress) {
      console.warn('Both "fromAddress" and "toAddress" are required.');
      return; // Ensure both addresses are available before proceeding
    }

    if (!googleMapsService) {
      console.error('Google Maps Service is not initialized.');
      return;
    }

    if (!setRouteMarker) {
      console.error('The "setRouteMarker" function is not available.');
      return;
    }

    try {
      await setRouteMarker(fromAddress, toAddress); // Call setRouteMarker
      console.log('Route marker set successfully.');
      setShowRouteModalHome(true); // Open the route modal on success
    } catch (error) {
      console.error('Error setting route marker:', error);
    }
  };

  useEffect(() => {
    if (fromAddress && toAddress) {
      handleSubmit(); // Automatically call handleSubmit when both addresses are set
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fromAddress, toAddress, setRouteMarker]);

  const toggleAddresshandleHome = () => {
    setShowRouteModalHome(false);
  };

  return (
    <div className="dark:bg-dark3">
      <CheckStepScript />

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
        <SearchParamsHandler onParamDetected={handleParamDetected} />

        <GoogleMap recenterView={recenterView} location={location} />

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

        {!showRouteModalHome && !isMapModalOpen && (
          <div
            onClick={() => {
              setLocationInputVisible(false);
            }}
          >
            <LocationInput toggleAddressInput={toggleAddressInput} isvisible={isLocationInputVisible} />
          </div>
        )}

        {!isLocationInputVisible && (
          <SelectAddressInput toggleAddressInput={toggleAddressInput} onSubmit={handleSubmit} />
        )}
        {showRouteModalHome && (
          <RouteModal
            toggleAddressInput={toggleAddresshandleHome}
            initDistanceInKm={toAddress.distance ?? 0}
            initialFromAddress={{
              name: fromAddress.name,
              description: fromAddress.description,
              lat: fromAddress.lat,
              lng: fromAddress.lng,
              id: fromAddress.id,
            }}
            initialToAddress={{
              name: toAddress.name,
              description: toAddress.description,
              lat: toAddress.lat,
              lng: toAddress.lng,
              id: toAddress.id,
            }}
          />
        )}
      </Suspense>

      <SideNav />
    </div>
  );
};

export default Home;
