'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useMap } from '@/app/components/providers/MapProvider.client';
import TripToDestinationModal from '../modals/trip-to-destination-modal';
import DriverIsArrivingModal from '../modals/driver-is-arriving-modal';
import ArrivedTripModal from '../modals/arrived-modal';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store';
import { useQueryClient } from '@tanstack/react-query';
import useGetTripById from '@/app/hooks/useGetTripById';
import { useGetDriverProfile } from '@/app/hooks/useGetDriverProfile';
import useSetRoute from '@/app/hooks/useSetRoute'; // Adjust the import path as needed

export default function TripMap() {
  const queryClient = useQueryClient();
  const { googleMapsService, mapInstance } = useMap();
  const TripInformations = useSelector((state: RootState) => state.TripInformations);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceYtipMap = useRef<google.maps.Map | null>(null);
  const { setRouteMarker, durationInMinutes } = useSetRoute(googleMapsService, mapInstance);

  const { Trip: CurrentTrip, isLoading: FetchingTripInterval } = useGetTripById(
    TripInformations.PendingTripResponseObj ? TripInformations.PendingTripResponseObj.id : '0'
  );
  const [isWaitingForDriverToStart, setIsWaitingForDriverToStart] = useState(false);
  const [currentModal, setCurrentModal] = useState<'arriving' | 'trip' | 'arrived' | null>('arriving');

  // Extract pickup and dropoff locations from TripInformations
  const pickupLocation = TripInformations.pickupAddress;
  const dropoffLocation = TripInformations.dropoffAddress;

  // Fetch driver profile using the hook
  const { DriverProfile: driverProfile, isLoading: isFetchingDriverProfile } = useGetDriverProfile(
    CurrentTrip?.data.driverId
  );

  // Adjust map bounds to fit markers
  useEffect(() => {
    const interval = setInterval(() => {
      if (TripInformations.PendingTripResponseObj?.id) {
        queryClient.invalidateQueries({ queryKey: ['Trip', TripInformations.PendingTripResponseObj.id] });
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [TripInformations.PendingTripResponseObj, queryClient]);

  // Handle trip status changes
  useEffect(() => {
    if (CurrentTrip?.data.status === 4) {
      setIsWaitingForDriverToStart(false);
      setCurrentModal('trip');
    } else if (CurrentTrip?.data.status === 5) {
      setCurrentModal('arrived');
    }
  }, [CurrentTrip]);

  // Initialize map
  const [isMapInitialized, setIsMapInitialized] = useState(false);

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
        console.log('initializing');
        const map = new google.maps.Map(mapContainerRef.current, mapOptions);
        mapInstance.current = map; // Update the ref with the Map object
        mapInstanceYtipMap.current = map; // Update the ref with the Map object
        setIsMapInitialized(true); // Mark the map as initialized

        console.log('Map initialized successfully.');
      } catch (error) {
        console.error('Error during map initialization:', error);
      }
    };

    initializeMap();
  }, [googleMapsService, mapInstance, pickupLocation]);

  // Set route on the map
  useEffect(() => {
    const setRoute = async () => {
      if (!googleMapsService || !setRouteMarker || !isMapInitialized) {
        console.error('Google Maps service, setRouteMarker, map instance, or map is not initialized.');
        return;
      }

      // Validate pickup and dropoff locations
      if (
        isNaN(pickupLocation.lat) ||
        isNaN(pickupLocation.lng) ||
        isNaN(dropoffLocation.lat) ||
        isNaN(dropoffLocation.lng)
      ) {
        console.error('Invalid pickup or dropoff location: lat or lng is NaN');
        return;
      }
      // Set route on the map
      setRouteMarker(
        { lat: pickupLocation.lat, lng: pickupLocation.lng },
        { lat: dropoffLocation.lat, lng: dropoffLocation.lng },
        true
      );
      console.log('Route set successfully.');
    };

    if (isMapInitialized) {
      setRoute();
    }
  }, [googleMapsService, pickupLocation, dropoffLocation, isMapInitialized, setRouteMarker]);

  return (
    <div className="h-screen max-w-screen-sm w-full">
      <div ref={mapContainerRef} className="w-full h-full" />
      {currentModal === 'arriving' && driverProfile && (
        <DriverIsArrivingModal
          remainingTime={durationInMinutes ?? 0} // You can calculate this based on your logic
          Driver={driverProfile}
        />
      )}
      {currentModal === 'trip' && driverProfile && CurrentTrip && (
        <TripToDestinationModal
          Driver={driverProfile}
          FromAddress={pickupLocation}
          ToAddress={dropoffLocation}
          DistanceInKm={CurrentTrip.data.distance}
        />
      )}
      {currentModal === 'arrived' && <ArrivedTripModal isOpen={true} onCloseModal={() => setCurrentModal(null)} />}
    </div>
  );
}
