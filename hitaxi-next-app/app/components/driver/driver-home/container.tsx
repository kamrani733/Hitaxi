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
import { getItem, removeItem, setItem } from '@/app/core/utils/storage.service';
import { useQueryClient } from '@tanstack/react-query';
import DriverSideIsArrivingModal from '../../modals/driver-side-is-arriving-modal';
import { useGetUserProfile } from '@/app/core/services/hooks/profile/useGetUserProfile';
import { useSelector } from 'react-redux';
import { useEditTrip } from '@/app/core/services/hooks/trip/useEditTrip';
import TripFab from '../../overlays/start-trip-fab';
import ConfirmStartTripModal from '../../modals/confirm-start-trip-modal';
import { TripType } from '@/app/core/types/trip.type';
import { RootState } from '@/app/lib/store';
import { useMap } from '../../providers/MapProvider.client';
import useSetRoute from '@/app/hooks/useSetRoute';
import { useSendLocation } from '@/app/core/services/hooks/trip/useSendLocation';
import DriverSideIsToDestinationModal from '../../modals/driver-side-is-to-destination-modal';
import { useRouter } from 'next/navigation';

import { INTERVALS } from '@/app/config/config';
import { getUser } from '@/app/core/services/auth';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';

interface GeocoderResult {
  geometry: {
    location: {
      lat: () => number;
      lng: () => number;
    };
  };
}

type GeocoderStatus =
  | 'OK'
  | 'ZERO_RESULTS'
  | 'OVER_QUERY_LIMIT'
  | 'REQUEST_DENIED'
  | 'INVALID_REQUEST'
  | 'UNKNOWN_ERROR';

export default function Container() {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true); // Ensure client-side only logic
  }, []);
  const { pickupAddress, dropoffAddress } = useSelector((state: RootState) => state.TripInformations);
  const { mutate: SendLocation, data, isPending } = useSendLocation();
  const { User, isLoading, isError } = useGetUser();
  const [restartIntervalFlag, setRestartIntervalFlag] = useState(false);
  const [userId, setUserId] = useState<string>(User?.id);
  const queryClient = useQueryClient();
  const [isModalEnableLocationOpen, setEnableLocationModalOpen] = useState<boolean>(false);
  const [recenterView, setRecenterView] = useState<boolean>(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isBannerVisible, setBannerVisible] = useState<boolean>(false);
  const { UserProfile: userProfile } = useGetUserProfile(userId ? userId : '');
  const [isModalClosed, setModalClosed] = useState<boolean>(false);
  const { mutate: EditTrip, isSuccess: isEditSuccess } = useEditTrip();
  const [isWarningModalOpen, setIsWarningModalOpen] = useState(false);
  const activeTrip = useRef<TripType | null>(null);
  const [tripState, setTripState] = useState<'NotActive' | 'Arriving' | 'Started' | 'Finished' | null>(null);
  const { googleMapsService, mapInstance } = useMap();
  const { setRouteMarker, durationInMinutes } = useSetRoute(googleMapsService, mapInstance);
  const router = useRouter();

  const handleNotNow = () => {
    if (!navigator.geolocation) {
      console.error('Geolocation is not supported by this browser.');
      setEnableLocationModalOpen(true); // Show modal if geolocation is unavailable
      return;
    } else {
      setEnableLocationModalOpen(false);
    }
  };

  const handleStartTripClick = () => {
    console.log('clicked');
    checkForActvieTrip();
    if (!activeTrip.current) return;
    console.log(activeTrip);
    if (activeTrip.current.status === 3) {
      console.log('start');
      EditTrip({
        variables: {
          status: 4,
        },
        tripId: activeTrip.current.id,
      });
      setTripState('Started');

      let storedTrip = getItem('TaxiBookingStep');
      storedTrip.information.status = 4;
      setItem('TaxiBookingStep', storedTrip);
      activeTrip.current = storedTrip.information;
    } else if (activeTrip.current.status === 4) {
      EditTrip({
        variables: {
          status: 5,
        },
        tripId: activeTrip.current.id,
      });
      setTripState('Finished');
      removeItem('TaxiBookingStep');
      setModalClosed(true);
      if (isEditSuccess) {
        getItem('isDriver') && router.push('/quests');
      }
    }
    setIsWarningModalOpen(false);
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

  const updateRoute = () => {
    if (!activeTrip.current || !pickupAddress || !dropoffAddress || isLoading) return;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        // Make callback async
        const driverLocation = { lat: position.coords.latitude, lng: position.coords.longitude };
        setLocation(driverLocation);
        SendLocation({
          Lat: driverLocation.lat?.toString(),
          Lng: driverLocation.lng?.toString(),
          TripId: activeTrip.current ? activeTrip.current.id : '',
        });

        const google = await googleMapsService.loadGoogleMaps(); // Load Google API
        const geocoder = new google.maps.Geocoder(); // Create Geocoder instance
        if (tripState === 'Arriving' && activeTrip.current && pickupAddress) {
          geocoder.geocode(
            { location: { lat: pickupAddress.lat, lng: pickupAddress.lng } },
            (results: GeocoderResult[], status: GeocoderStatus) => {
              if (status === 'OK' && results?.[0]) {
                const pickupLocation = {
                  lat: results[0].geometry.location.lat(),
                  lng: results[0].geometry.location.lng(),
                };
                setRouteMarker(driverLocation, pickupLocation, true);
              } else {
                console.warn('Geocoding failed:', status);
              }
            }
          );
        } else if (tripState === 'Started' && dropoffAddress) {
          geocoder.geocode(
            // Use geocoder instead of googleMapsService
            { address: dropoffAddress },
            (results: GeocoderResult[], status: GeocoderStatus) => {
              if (status === 'OK' && results?.[0]) {
                const dropoffLocation = {
                  lat: results[0].geometry.location.lat(),
                  lng: results[0].geometry.location.lng(),
                };
                setRouteMarker(driverLocation, dropoffLocation, true);
              }
            }
          );
        }
      },
      (error) => console.error('Error retrieving location:', error.message)
    );
  };

  useEffect(() => {
    if (tripState === 'Arriving' || tripState === 'Started') {
      const interval = setInterval(() => {
        updateRoute();
      }, INTERVALS.DRIVER_LOCATION_UPDATE);
      return () => clearInterval(interval);
    }
    /* eslint-disable-next-line */
  }, [tripState, location]);

  const checkForActvieTrip = async () => {
    if (isLoading) return;
    // Get the stored trip info from local storage
    const storedTrip: any = getItem('TaxiBookingStep');

    if (storedTrip && storedTrip.information && !userId) {
      if (storedTrip.information.status === 3) {
        // Optionally, clear the item from storage if the trip is finished
        setTripState('Arriving');
      } else if (storedTrip.information.status === 4) {
        setTripState('Started');
      }
      setModalClosed(false);
      activeTrip.current = storedTrip.information;
      setRestartIntervalFlag(true);
      setUserId(storedTrip.information.userId);
      await queryClient.invalidateQueries({
        queryKey: ['UserProfile', storedTrip.information.userId],
      });
      await queryClient.invalidateQueries({
        queryKey: ['DriverLocation', storedTrip.information.id],
      });
    }
    // Check if the trip is finished (status === 5)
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
        <div className="pointer-events-auto h-screen flex flex-col items-center w-full max-w-screen-sm">
          <div className="fixed bottom-36 flex-col flex justify-between w-full max-w-screen-sm px-4">
            <div className="self-end">
              <LocationFab onLocationClick={handleLocationClick} />
            </div>
            {tripState === 'Arriving' && (
              <div className="fixed right-6 bottom-1/4 z-[300] transform -translate-y-1/2 ">
                <TripFab fabText={'Start The Trip!'} onTripClick={() => setIsWarningModalOpen(true)} />
              </div>
            )}
            {tripState === 'Started' && (
              <div className="fixed right-6 bottom-1/4 z-[300] transform -translate-y-1/2 ">
                <TripFab fabText={'Finish The Trip!'} onTripClick={() => setIsWarningModalOpen(true)} />
              </div>
            )}
          </div>
        </div>
      </Suspense>
      <SendStatus restartIntervalFlag={restartIntervalFlag} />
      {userProfile && !isModalClosed && tripState == 'Arriving' && userId && (
        <DriverSideIsArrivingModal
          remainingTime={5}
          userProfile={userProfile}
          userId={activeTrip.current?.driverId ?? ''}
        />
      )}
      {userProfile && !isModalClosed && tripState == 'Started' && (
        <DriverSideIsToDestinationModal
          remainingTime={5}
          userProfile={userProfile}
          userId={activeTrip.current?.driverId ?? ''}
        />
      )}

      {isWarningModalOpen && (
        <ConfirmStartTripModal
          isConfirmCaseStartingTrip={tripState == 'Arriving'}
          handleConfirm={handleStartTripClick}
          handleCancel={() => setIsWarningModalOpen(false)}
        />
      )}
      <SideNav />
    </>
  );
}
