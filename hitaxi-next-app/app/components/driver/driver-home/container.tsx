'use client';
import React, { useEffect, useState, useRef, Suspense, useMemo } from 'react';
import LocationFab from '@/app/components/overlays/location-fab';
import SideNav from '@/app/components/navbars/side-nav';
import GoogleMap from '@/app/components/maps/google-map';
import EnableLocationModal from '@/app/components/modals/enable-location';
import LocationPermissionHandler from '@/app/components/permission-handlers/location-permission-handler';
import LocationErrorBanner from '@/app/components/permission-handlers/location-error-banner';
import SendStatus from '@/app/components/driver/driver-home/send-status';
import CheckDriverTripScript from '../../common/check-driver-trip-script';
import { getItem, removeItem } from '@/app/core/utils/storage.service';
import { SetAllInformations } from '@/app/lib/features/TripSlice';

export default function Container() {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true); // Ensure client-side only logic
  }, []);
  const CurrentStep = getItem('TaxiBookingStep');
  const [restartIntervalFlag, setRestartIntervalFlag] = useState(false);
  const [isModalEnableLocationOpen, setEnableLocationModalOpen] = useState<boolean>(false);
  const [recenterView, setRecenterView] = useState<boolean>(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isBannerVisible, setBannerVisible] = useState<boolean>(false);
  const [isModalClosed, setModalClosed] = useState<boolean>(false);
  let storedTrip: any;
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
      },
      (error) => {
        console.error('Error retrieving location:', error.message);
        setEnableLocationModalOpen(true); // Show modal if permission is denied
      }
    );
  };

  const checkForActvieTrip = () => {
    // Get the stored trip info from local storage
    storedTrip = getItem('TaxiBookingStep');
    if (storedTrip && storedTrip.information) {
      if (storedTrip.information.status === 3) {
        dispatch(SetAllInformations(storedTrip.information));
        // Optionally, clear the item from storage if the trip is finished
        setModalClosed(false);
        setRestartIntervalFlag((prev) => !prev);
      }
      // Check if the trip is finished (status === 5)
      if (storedTrip.information.status === 5) {
        // Optionally, clear the item from storage if the trip is finished
        removeItem('TaxiBookingStep');
        setModalClosed(true);
        // Redirect or handle finished trip scenario
      }
    }
  };
  return (
    <>
      <CheckDriverTripScript onFinished={checkForActvieTrip} />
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
      <SendStatus restartIntervalFlag={restartIntervalFlag} />
      <SideNav />
    </>
  );
}
function dispatch(arg0: {
  payload: {
    PendingTripResponseObj: any;
    promos: import('../../../core/types/promos.type').PromoType[];
    carType: Number;
    tripCost: Number;
    pickupAddress: import('../../../core/types/Address.type').TripAddress;
    dropoffAddress: import('../../../core/types/Address.type').TripAddress;
  };
  type: 'TripSlice/SetAllInformations';
}) {
  throw new Error('Function not implemented.');
}
