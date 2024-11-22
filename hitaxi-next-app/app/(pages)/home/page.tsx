'use client';
import React, { useEffect, useState, useRef, Suspense, useMemo } from 'react';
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
import { useMap } from '@/app/hooks/MapProvider.client'; // Adjust the path as needed
import RouteModal from '@/app/components/modals/routemodal';
import { useSearchParams } from 'next/navigation';

const Home: React.FC = () => {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true); // Ensure client-side only logic
  }, []);
  const searchParams = useSearchParams();
  const paramName = isClient ? searchParams.get('name') : null;
  const [isModalEnableLocationOpen, setEnableLocationModalOpen] =
    useState<boolean>(false);
  const { googleMapsService, setRouteMarker, clearMarkers } = useMap(); // Access the GoogleMapsService from context
  const [isMapModalOpen, setMapModalOpen] = useState<boolean>(false);

  const [recenterView, setRecenterView] = useState<boolean>(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [showRouteModalHome, setShowRouteModalHome] = useState(false);

  const [toAddress, setToAddress] = useState<any>(null);
  const [fromAddress, setFromAddress] = useState<any>(null);
  const memoizedFromAddress = useMemo(() => fromAddress, [fromAddress]);
  const memoizedToAddress = useMemo(() => toAddress, [toAddress]);

  const [isBannerVisible, setBannerVisible] = useState<boolean>(false);
  const [isLocationInputVisible, setLocationInputVisible] =
    useState<boolean>(true);

  const handleNotNow = () => {
    console.log('User chose not to enable location; using default location');
    setLocation({ lat: 37.7749, lng: -122.4194 });
    setEnableLocationModalOpen(false);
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

  const handleRendeRoute = async (fromAddressNew: any, toAddressNew: any) => {
    // Update only when addresses change
    console.log('to', toAddressNew);
    if (
      !fromAddress ||
      fromAddress.id !== fromAddressNew.id ||
      !toAddress ||
      toAddress.id !== toAddressNew.id
    ) {
      clearMarkers();
      if (googleMapsService && setRouteMarker) {
        await setRouteMarker(fromAddressNew, toAddressNew); // Use new addresses
        // setFromAddress(fromAddressNew); // Update state only here
        // setToAddress(toAddressNew);
      }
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
        setShowRouteModalHome(true);
      } else {
        console.error('setMarker function is not available');
      }
    } else {
      console.error('Google Maps Service is not initialized');
    }
  };

  useEffect(() => {
    if (paramName) {
      setMapModalOpen(true);
    }
  }, [paramName]);

  const toggleAddresshandleHome = () => {
    setShowRouteModalHome(false);
  };
  return (
    <>
      <Suspense fallback={<div>Loading Map...</div>}>
        <LocationPermissionHandler
          setLocation={setLocation}
          setModalOpen={setEnableLocationModalOpen}
          setBannerVisible={setBannerVisible}
        />
        <LocationErrorBanner
          isBannerVisible={isBannerVisible}
          setBannerVisible={setBannerVisible}
        />
        {isModalEnableLocationOpen && (
          <EnableLocationModal
            isOpen={isModalEnableLocationOpen}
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
        {!showRouteModalHome && !isMapModalOpen && (
          <LocationInput
            toggleAddressInput={toggleAddressInput}
            isvisible={isLocationInputVisible}
          />
        )}

        {!isLocationInputVisible && (
          <SelectAddressInput
            toggleAddressInput={toggleAddressInput}
            fromAddressdefault={fromAddress}
            onSubmit={handleSubmit}
          />
        )}
        {showRouteModalHome && (
          <RouteModal
            toggleAddressInput={toggleAddresshandleHome}
            initDistanceInKm={memoizedToAddress.distance}
            initialFromAddress={{
              name: memoizedFromAddress.name,
              description: memoizedFromAddress.description,
              lat: memoizedFromAddress.lat,
              lng: memoizedFromAddress.lng,
              id: memoizedFromAddress.id,
            }}
            initialToAddress={{
              name: memoizedToAddress.name,
              description: memoizedToAddress.description,
              lat: memoizedToAddress.lat,
              lng: memoizedToAddress.lng,
              id: memoizedToAddress.id,
            }}
          />
        )}
      </Suspense>

      <SideNav />
    </>
  );
};

export default Home;
