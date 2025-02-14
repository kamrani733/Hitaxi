/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useMap } from '@/app/components/providers/MapProvider.client';
import TripToDestinationModal from '../modals/trip-to-destination-modal';
import DriverIsArrivingModal from '../modals/driver-is-arriving-modal';
import ArrivedTripModal from '../modals/arrived-modal';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store';
import { useQueryClient } from '@tanstack/react-query';
import useGetTripById from '@/app/core/services/hooks/trip/useGetTripById';
import { useGetDriverProfile } from '@/app/core/services/hooks/profile/useGetDriverProfile';
import useSetRoute from '@/app/hooks/useSetRoute';
import YourMoodModal from '../taxi-booking/trip/your-review-modal';
import RateDriverModal from '../taxi-booking/trip/rate-driver-modal';
import TipForDriverModal from '../modals/tip-for-driver-modal';
import { useRouter } from 'next/navigation';
import { ResetTripStates, SetAllInformations } from '@/app/lib/features/TripSlice';
import { getItem } from '@/app/core/utils/storage.service';
import useGetDriverLocation from '@/app/core/services/hooks/trip/useGetDriverLocation';

export default function TripMap() {
  const queryClient = useQueryClient();
  const { googleMapsService, mapInstance } = useMap();
  const TripInformations = useSelector((state: RootState) => state.TripInformations);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceYtipMap = useRef<google.maps.Map | null>(null);
  const { setRouteMarker, durationInMinutes } = useSetRoute(googleMapsService, mapInstance);
  const router = useRouter();
  const dispatch = useDispatch();
  const { Trip: CurrentTrip } = useGetTripById(
    TripInformations.PendingTripResponseObj ? TripInformations.PendingTripResponseObj.id : '0'
  );
  const [isWaitingForDriverToStart, setIsWaitingForDriverToStart] = useState(false);
  const [currentModal, setCurrentModal] = useState<'arriving' | 'trip' | 'arrived' | 'mood' | 'rate' | 'tip' | null>(
    'arriving'
  );
  const [hasShownArrivedModal, setHasShownArrivedModal] = useState(false); // New state variable

  const [pickupLocation, setPickupLocation] = useState<any>(null);
  const [dropoffLocation, setDropoffLocation] = useState<any>(null);
  const { DriverProfile: driverProfile } = useGetDriverProfile(CurrentTrip?.data.driverId);
  const { DriverLocation } = useGetDriverLocation(CurrentTrip?.data.id);

  useEffect(() => {
    const currentStep = getItem('TaxiBookingStep');
    if (currentStep) {
      currentStep.step === 'trip' ? dispatch(SetAllInformations(currentStep.information)) : router.push('/home');
    } else {
      router.push('/home');
    }
  }, []);

  useEffect(() => {
    if (TripInformations.PendingTripResponseObj) {
      const interval = setInterval(() => {
        if (TripInformations.PendingTripResponseObj?.id) {
          queryClient.invalidateQueries({ queryKey: ['Trip', TripInformations.PendingTripResponseObj.id] });
          queryClient.invalidateQueries({ queryKey: ['DriverLocation', TripInformations.PendingTripResponseObj.id] });
        }
      }, 30000);

      return () => clearInterval(interval);
    }
  }, [TripInformations.PendingTripResponseObj]);

  // useEffect(() => {
  //   if (DriverLocation) {
  //     setPickupLocation(DriverLocation.data.lng);
  //   }
  // }, [DriverLocation]);

  useEffect(() => {
    if (CurrentTrip?.data.status === 3) {
      // For phase one :
      // console.log('Driver Is Coming:');
      // console.log('Your Location :', {
      //   lat: TripInformations.pickupAddress.lat,
      //   lng: TripInformations.pickupAddress.lng,
      // });
      // console.log('Driver Location :', {
      //   lat: Number(DriverLocation?.data.lat),
      //   lng: Number(DriverLocation?.data.lng),
      // });

      setDropoffLocation({
        lat: TripInformations.pickupAddress.lat,
        lng: TripInformations.pickupAddress.lng,
      });
      setPickupLocation({
        lat: Number(DriverLocation?.data.lat),
        lng: Number(DriverLocation?.data.lng),
      });
    } else if (CurrentTrip?.data.status === 4) {
      setIsWaitingForDriverToStart(false);
      setCurrentModal('trip'); // Show trip modal
      setDropoffLocation({
        lat: Number(DriverLocation?.data.lat),
        lng: Number(DriverLocation?.data.lng),
      });
      setPickupLocation({
        lat: TripInformations.dropoffAddress.lat,
        lng: TripInformations.dropoffAddress.lng,
      });
    } else if (CurrentTrip?.data.status === 5 && !hasShownArrivedModal) {
      setCurrentModal('arrived');
      setHasShownArrivedModal(true);
    }
  }, [CurrentTrip, hasShownArrivedModal]);

  const closeModal = () => {
    if (currentModal === 'arrived') {
      setCurrentModal('mood'); // Transition to mood modal
    } else if (currentModal === 'mood') {
      setCurrentModal('rate'); // Transition to rate modal
    } else if (currentModal === 'rate') {
      setCurrentModal('tip'); // Transition to tip modal
    } else if (currentModal === 'tip') {
      setCurrentModal(null); // Close all modals
      // router.push('/home'); // Navigate to home
      dispatch(ResetTripStates()); // Reset trip states
      setHasShownArrivedModal(false); // Reset the state variable
    }
  };

  useEffect(() => {
    if (CurrentTrip?.data.status === 4) {
      setIsWaitingForDriverToStart(false);
      setCurrentModal('trip'); // Show trip modal
    } else if (CurrentTrip?.data.status === 5 && !hasShownArrivedModal) {
      setCurrentModal('arrived');
      setHasShownArrivedModal(true);
    }
  }, [CurrentTrip, hasShownArrivedModal]);

  const [isMapInitialized, setIsMapInitialized] = useState(false);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  const handleMoodSubmit = (mood: number) => {
    setSelectedMood(mood);
    setCurrentModal('rate');
  };

  useEffect(() => {
    const initializeMap = async () => {
      if (!googleMapsService || !mapContainerRef.current) {
        console.error('Google Maps service or map instance is not available.');
        return;
      }

      try {
        const google = await googleMapsService.loadGoogleMaps();
        if (!google) {
          console.error('Failed to load Google Maps.');
          return;
        }

        const mapOptions = {
          zoom: 16,
          disableDefaultUI: true,
          center: { lat: pickupLocation.lat, lng: pickupLocation.lng },
          mapTypeId: 'roadmap',
          streetViewControl: false,
          mapTypeControl: false,
          zoomControl: false,
          fullscreenControl: false,
          mapId: process.env.NEXT_PUBLIC_MAPS_API_ID || '',
        };

        const map = new google.maps.Map(mapContainerRef.current, mapOptions);
        mapInstance.current = map;
        mapInstanceYtipMap.current = map;
        setIsMapInitialized(true);
      } catch (error) {
        console.error('Error during map initialization:', error);
      }
    };

    initializeMap();
  }, [googleMapsService, mapInstance, pickupLocation]);

  useEffect(() => {
    const setRoute = async () => {
      if (!googleMapsService || !setRouteMarker || !isMapInitialized) {
        console.error('Google Maps service, setRouteMarker, map instance, or map is not initialized.');
        return;
      }

      if (
        isNaN(pickupLocation.lat) ||
        isNaN(pickupLocation.lng) ||
        isNaN(dropoffLocation.lat) ||
        isNaN(dropoffLocation.lng)
      ) {
        console.error('Invalid pickup or dropoff location: lat or lng is NaN');
        return;
      }
      setRouteMarker(
        { lat: pickupLocation.lat, lng: pickupLocation.lng },
        { lat: dropoffLocation.lat, lng: dropoffLocation.lng },
        true
      );
    };

    /* if (isMapInitialized) { */
    setRoute();
    // }
  }, [googleMapsService, pickupLocation, dropoffLocation, isMapInitialized, setRouteMarker]);

  return (
    <div className="h-screen max-w-screen-sm w-full">
      {dropoffLocation && pickupLocation ? (
        <div ref={mapContainerRef} className="w-full h-full">
          {currentModal === 'arriving' && driverProfile && (
            <DriverIsArrivingModal remainingTime={durationInMinutes ?? 0} Driver={driverProfile} />
          )}
          {currentModal === 'trip' && driverProfile && CurrentTrip && (
            <TripToDestinationModal
              Driver={driverProfile}
              FromAddress={pickupLocation}
              ToAddress={dropoffLocation}
              DistanceInKm={CurrentTrip.data.distance}
            />
          )}
          {currentModal === 'arrived' && (
            <ArrivedTripModal
              isOpen={true}
              onCloseModal={() => setCurrentModal('mood')} // Transition to mood modal when "OK" is clicked
            />
          )}
          {currentModal === 'mood' && (
            <YourMoodModal
              Driver={driverProfile}
              openModal={true}
              setOpenModal={(isOpen) => {
                if (!isOpen) closeModal();
              }}
              onSubmit={handleMoodSubmit} // Pass the selected mood to the parent
            />
          )}
          {currentModal === 'rate' && (
            <RateDriverModal
              Driver={driverProfile}
              mood={selectedMood!} // Pass the selected mood
              onSubmit={() => setCurrentModal('tip')} // Transition to tip modal
              openModal={true}
              setOpenModal={(isOpen) => {
                if (!isOpen) closeModal();
              }}
            />
          )}
          {currentModal === 'tip' && <TipForDriverModal Driver={driverProfile} startNumber={3} onSubmit={closeModal} />}
        </div>
      ) : (
        <div className="w-fit m-auto mt-10">Loading...</div>
      )}
    </div>
  );
}
