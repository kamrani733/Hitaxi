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
import { getItem, removeItem } from '@/app/core/utils/storage.service';
import useGetDriverLocation from '@/app/core/services/hooks/trip/useGetDriverLocation';
import { TripAddress } from '@/app/core/types/Address.type';
import { INTERVALS } from '@/app/config/config';

export default function TripMap() {
  const queryClient = useQueryClient();
  const { googleMapsService, mapInstance } = useMap();
  const TripInformations = useSelector((state: RootState) => state.TripInformations);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceYtipMap = useRef<google.maps.Map | null>(null);
  const { setRouteMarker, durationInMinutes } = useSetRoute(googleMapsService, mapInstance);
  const router = useRouter();
  const dispatch = useDispatch();
  const [currentModal, setCurrentModal] = useState<'arriving' | 'trip' | 'arrived' | 'mood' | 'rate' | 'tip' | null>(
    null
  );

  const [hasShownArrivedModal, setHasShownArrivedModal] = useState(false);
  const tripId = TripInformations?.PendingTripResponseObj?.id;
  const { Trip: CurrentTrip } = useGetTripById(tripId);

  const driverId = CurrentTrip?.data?.driverId;
  const userId = CurrentTrip?.data?.userId;
  const { DriverProfile: driverProfile } = useGetDriverProfile(driverId);

  // For driver location, assuming it uses the trip ID:
  const { DriverLocation } = useGetDriverLocation(tripId);

  const [isMapInitialized, setIsMapInitialized] = useState(false);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const { pickupAddress, dropoffAddress } = useSelector((state: RootState) => state.TripInformations);
  const pickupAddressRef = useRef<TripAddress>(pickupAddress);
  const dropoffAddressRef = useRef<TripAddress>(dropoffAddress);

  // Update the initial data loading useEffect
  useEffect(() => {
    // Only run if we don't have trip info in Redux'
    if (
      !TripInformations.PendingTripResponseObj ||
      !pickupAddressRef.current ||
      Object.keys(TripInformations.PendingTripResponseObj).length === 0
    ) {
      const currentStep = getItem('TaxiBookingStep');
      if (currentStep?.step === 'trip' && currentStep.information?.id) {
        dispatch(SetAllInformations(currentStep.information));
        console.log('is available', currentStep.information);
        // Set locations directly from localStorage
        pickupAddressRef.current = currentStep.information.pickupAddress;
        dropoffAddressRef.current = currentStep.information.dropoffAddress;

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

  // Poll for updates
  useEffect(() => {
    let intervalId: number | null = null;

    if (TripInformations.PendingTripResponseObj?.id) {
      intervalId = window.setInterval(async () => {
        // Refresh trip data
        await queryClient.invalidateQueries({
          queryKey: ['Trip', TripInformations.PendingTripResponseObj?.id],
        });
        if (!driverProfile) {
          await queryClient.invalidateQueries({
            queryKey: ['DriverProfile', CurrentTrip?.data.driverId],
          });
        }
        // Refresh driver location
        await queryClient.invalidateQueries({
          queryKey: ['DriverLocation', TripInformations.PendingTripResponseObj?.id],
        });
      }, INTERVALS.TRIP_MAP);
    }

    return () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
      }
    };
  }, [TripInformations.PendingTripResponseObj?.id, queryClient, CurrentTrip?.data.driverId]);

  // Handle status changes
  useEffect(() => {
    if (
      !CurrentTrip?.data ||
      !DriverLocation?.data ||
      !pickupAddressRef.current ||
      !TripInformations.PendingTripResponseObj
    )
      return;
    switch (CurrentTrip?.data?.status) {
      case 3: // Arriving
        setRouteMarker(
          { lat: Number(DriverLocation?.data.lat), lng: Number(DriverLocation?.data.lng) },
          { lat: Number(pickupAddressRef.current.lat), lng: Number(pickupAddressRef.current.lat) },
          true
        );

        setCurrentModal('arriving');
        break;

      case 4: // In progress
        setRouteMarker(
          { lat: Number(DriverLocation?.data.lat), lng: Number(DriverLocation?.data.lng) },
          { lat: Number(dropoffAddressRef.current.lat), lng: Number(dropoffAddressRef.current.lng) },
          true
        );

        setCurrentModal('trip');
        break;

      case 5: // Arrived
        if (!hasShownArrivedModal) {
          setCurrentModal('arrived');
          setHasShownArrivedModal(true);
        }
        break;
      case 6: // canceled
        removeItem('TaxiBookingStep');
        dispatch(ResetTripStates());
        router.push('home');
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
        removeItem('TaxiBookingStep');
        break;
    }
  };

  // Map initialization
  useEffect(() => {
    if (!googleMapsService || !mapContainerRef.current || isMapInitialized || !pickupAddressRef.current) return;

    const initializeMap = async () => {
      try {
        const google = await googleMapsService.loadGoogleMaps();
        if (!google) return;

        const map = new google.maps.Map(mapContainerRef.current!, {
          zoom: 16,
          disableDefaultUI: true,
          center: pickupAddressRef.current,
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
  }, [googleMapsService, isMapInitialized, pickupAddressRef.current]);

  // Route updates
  useEffect(() => {
    if (!isMapInitialized || !pickupAddressRef.current || !dropoffAddressRef.current) return;

    setRouteMarker(
      { lat: pickupAddressRef.current.lat, lng: pickupAddressRef.current.lng },
      { lat: dropoffAddressRef.current.lat, lng: dropoffAddressRef.current.lng },
      true
    );
  }, [googleMapsService, isMapInitialized]);
  return (
    <div className="h-screen max-w-screen-sm w-full">
      {pickupAddressRef.current && dropoffAddressRef.current ? (
        <div ref={mapContainerRef} className="w-full h-full">
          {currentModal === 'arriving' && driverProfile && (
            <DriverIsArrivingModal remainingTime={durationInMinutes ?? 0} Driver={driverProfile} userId={userId} />
          )}
          {currentModal === 'trip' && driverProfile && CurrentTrip && (
            <TripToDestinationModal
              Driver={driverProfile}
              FromAddress={pickupAddress}
              ToAddress={dropoffAddress}
              DistanceInKm={CurrentTrip.data.distance}
              userId={userId}
            />
          )}
          {currentModal === 'arrived' && (
            <ArrivedTripModal isOpen={true} onCloseModal={() => setCurrentModal('mood')} />
          )}
          {currentModal === 'mood' && driverProfile && (
            <YourMoodModal
              Driver={driverProfile}
              openModal={true}
              setOpenModal={(isOpen) => {
                if (!isOpen) closeModal();
              }}
              onSubmit={handleMoodSubmit}
            />
          )}
          {currentModal === 'rate' && driverProfile && (
            <RateDriverModal
              Driver={driverProfile}
              mood={selectedMood!}
              onSubmit={() => setCurrentModal('tip')}
              openModal={true}
              setOpenModal={(isOpen) => {
                if (!isOpen) closeModal();
              }}
            />
          )}
          {currentModal === 'tip' && driverProfile && (
            <TipForDriverModal Driver={driverProfile} startNumber={3} onSubmit={closeModal} />
          )}
        </div>
      ) : (
        <div className="w-fit m-auto mt-10">Loading...</div>
      )}
    </div>
  );
}
