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
import { Root } from 'postcss';

export default function TripMap() {
  const queryClient = useQueryClient();
  const { googleMapsService, mapInstance } = useMap();
  const TripInformations = useSelector((state: RootState) => state.TripInformations);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceYtipMap = useRef<google.maps.Map | null>(null);
  const { setRouteMarker, durationInMinutes } = useSetRoute(googleMapsService, mapInstance);
  const router = useRouter();
  const dispatch = useDispatch();
  const [isModalShown, setIsModalShown] = useState(false);
  const [currentModal, setCurrentModal] = useState<'arriving' | 'trip' | 'arrived' | 'mood' | 'rate' | 'tip' | null>(
    null
  );

  const [hasShownArrivedModal, setHasShownArrivedModal] = useState(false);
  const [pickupLocation, setPickupLocation] = useState<any>(null);
  const [dropoffLocation, setDropoffLocation] = useState<any>(null);
  const tripId = TripInformations?.PendingTripResponseObj?.id;
  const { Trip: CurrentTrip } = useGetTripById(tripId);

  const driverId = CurrentTrip?.data?.driverId;
  const { DriverProfile: driverProfile } = useGetDriverProfile(driverId);

  // For driver location, assuming it uses the trip ID:
  const { DriverLocation } = useGetDriverLocation(tripId);

  const [isMapInitialized, setIsMapInitialized] = useState(false);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const { pickupAddress, dropoffAddress } = useSelector((state: RootState) => state.TripInformations);

  // Update the initial data loading useEffect
  useEffect(() => {
    // Only run if we don't have trip info in Redux'
    console.log('PendingTripResponseObj', TripInformations.PendingTripResponseObj);
    if (!TripInformations.PendingTripResponseObj || Object.keys(TripInformations.PendingTripResponseObj).length === 0) {
      const currentStep = getItem('TaxiBookingStep');
      if (currentStep?.step === 'trip' && currentStep.information?.id) {
        console.log('Loading trip from localStorage:', currentStep.information);
        dispatch(SetAllInformations(currentStep.information));

        // Set locations directly from localStorage
        setPickupLocation({
          lat: parseFloat(currentStep.information.pickupAddress.lat),
          lng: parseFloat(currentStep.information.pickupAddress.lng),
        });
        setDropoffLocation({
          lat: parseFloat(currentStep.information.dropoffAddress.lat),
          lng: parseFloat(currentStep.information.dropoffAddress.lng),
        });
        setCurrentModal('arriving');
        if (TripInformations.PendingTripResponseObj?.id) {
          console.log('is available', TripInformations.PendingTripResponseObj);
          // Force immediate query for trip data
          queryClient.invalidateQueries({
            queryKey: ['Trip', currentStep.information.id],
          });
          queryClient.invalidateQueries({
            queryKey: ['DriverProfile', currentStep.information.driverId],
          });
        }
      } else {
        router.push('/home');
      }
    }
  }, [dispatch, router, TripInformations.PendingTripResponseObj]); // Add TripInformations to dependencies
  const handleMoodSubmit = (mood: number) => {
    setSelectedMood(mood);
    setCurrentModal('rate');
  };
  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    const startPolling = (tripId: string) => {
      intervalId = setInterval(async () => {
        console.log('Polling updates for trip:', tripId, TripInformations.PendingTripResponseObj, CurrentTrip);

        // Refresh trip data
        await queryClient.invalidateQueries({
          queryKey: ['Trip', tripId],
        });

        // Refresh driver location
        await queryClient.invalidateQueries({
          queryKey: ['DriverLocation', tripId],
        });
      }, 5000);
    };

    if (TripInformations.PendingTripResponseObj?.id) {
      startPolling(TripInformations.PendingTripResponseObj.id);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [TripInformations.PendingTripResponseObj?.id, queryClient, CurrentTrip?.data.driverId]);
  // Handle status changes
  useEffect(() => {
    console.log(
      'current trip',
      CurrentTrip?.data,
      'driver location',
      DriverLocation?.data,
      'trip info',
      TripInformations.PendingTripResponseObj
    );

    if (!CurrentTrip?.data || !DriverLocation?.data || !TripInformations.PendingTripResponseObj) return;
    console.log('inside', isModalShown);
    switch (CurrentTrip?.data?.status) {
      case 3: // Arriving
        setPickupLocation({
          lat: Number(DriverLocation?.data.lat),
          lng: Number(DriverLocation?.data.lng),
        });
        setDropoffLocation({
          lat: Number(pickupAddress.lat),
          lng: Number(pickupAddress.lng),
        });
        setCurrentModal('arriving');
        break;

      case 4: // In progress
        setPickupLocation({
          lat: Number(DriverLocation?.data.lat),
          lng: Number(DriverLocation?.data.lng),
        });
        setDropoffLocation({
          lat: Number(dropoffAddress.lat),
          lng: Number(dropoffAddress.lng),
        });
        setCurrentModal('trip');
        break;

      case 5: // Arrived
        if (!hasShownArrivedModal) {
          setCurrentModal('arrived');
          setHasShownArrivedModal(true);
        }
        break;
    }
  }, [CurrentTrip?.data.status, DriverLocation, TripInformations.PendingTripResponseObj, hasShownArrivedModal]);

  // Modal transitions
  const closeModal = () => {
    switch (currentModal) {
      case 'arrived':
        setCurrentModal('mood');
        break;
      case 'mood':
        setCurrentModal('rate');
        break;
      case 'rate':
        setCurrentModal('tip');
        break;
      case 'tip':
        setCurrentModal(null);
        dispatch(ResetTripStates());
        setHasShownArrivedModal(false);
        router.push('/home');
        break;
    }
  };

  // Map initialization
  useEffect(() => {
    if (!googleMapsService || !mapContainerRef.current || isMapInitialized || !pickupLocation) return;

    const initializeMap = async () => {
      try {
        const google = await googleMapsService.loadGoogleMaps();
        if (!google) return;

        const map = new google.maps.Map(mapContainerRef.current!, {
          zoom: 16,
          disableDefaultUI: true,
          center: pickupLocation,
          mapId: process.env.NEXT_PUBLIC_MAPS_API_ID || '',
        });

        mapInstance.current = map;
        mapInstanceYtipMap.current = map;
        setIsMapInitialized(true);
      } catch (error) {
        console.error('Map initialization error:', error);
      }
    };

    initializeMap();
  }, [googleMapsService, isMapInitialized, pickupLocation]);

  // Route updates
  useEffect(() => {
    if (!isMapInitialized || !pickupLocation || !dropoffLocation) return;

    setRouteMarker(
      { lat: pickupLocation.lat, lng: pickupLocation.lng },
      { lat: dropoffLocation.lat, lng: dropoffLocation.lng },
      true
    );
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
