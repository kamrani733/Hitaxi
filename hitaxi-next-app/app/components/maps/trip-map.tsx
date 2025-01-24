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

type Location = {
  lat: number;
  lng: number;
  id: string;
  name: string;
  description: string;
};

export default function TripMap() {
  const queryClient = useQueryClient();
  const { googleMapsService, setRouteMarker, clearMarkers, mapInstance } = useMap();
  const TripInformations = useSelector((state: RootState) => state.TripInformations);

  const { Trip: CurrentTrip, isLoading: FetchingTripInterval } = useGetTripById(
    TripInformations.PendingTripResponseObj ? TripInformations.PendingTripResponseObj.id : '0'
  );
  const [isWaitingForDriverToStart, setIsWaitingForDriverToStart] = useState(false);
  const [currentModal, setCurrentModal] = useState<'arriving' | 'trip' | 'arrived' | null>('arriving');

  // Extract pickup and dropoff locations from TripInformations
  const pickupLocation = TripInformations.pickupAddress;
  const dropoffLocation = TripInformations.dropoffAddress;
  console.log('Pickup Location:', pickupLocation, 'dropoffLocation', dropoffLocation);
  // Debug: Log pickup and dropoff locations
  useEffect(() => {
    console.log('Pickup Location:', pickupLocation);
    console.log('Dropoff Location:', dropoffLocation);
  }, [pickupLocation, dropoffLocation]);

  // Fetch driver profile using the hook
  const { DriverProfile: driverProfile, isLoading: isFetchingDriverProfile } = useGetDriverProfile(
    CurrentTrip?.data.driverId
  );

  // Poll trip status every 30 seconds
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
  useEffect(() => {
    const initializeMap = async () => {
      if (!googleMapsService || !mapInstance.current) {
        console.error('Google Maps service or map instance is not available.');
        return;
      }

      // Validate pickup location
      if (isNaN(pickupLocation.lat) || isNaN(pickupLocation.lng)) {
        console.error('Invalid pickup location: lat or lng is NaN');
        return;
      }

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
        mapId: process.env.NEXT_PUBLIC_MAPS_API_ID,
      };

      const map = new google.maps.Map(mapInstance.current, mapOptions);
      mapInstance.current = map;
      console.log('Map initialized successfully.');
    };

    initializeMap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [googleMapsService, pickupLocation]);

  // Set route on the map
  useEffect(() => {
    const setRoute = async () => {
      if (!googleMapsService || !setRouteMarker) {
        console.error('Google Maps service or setRouteMarker is not available.');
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

      clearMarkers();
      await setRouteMarker(
        { lat: pickupLocation.lat, lng: pickupLocation.lng },
        { lat: dropoffLocation.lat, lng: dropoffLocation.lng },
        true
      );
      console.log('Route set successfully.');
    };

    setRoute();
  }, [clearMarkers, googleMapsService, pickupLocation, dropoffLocation, setRouteMarker]);

  return (
    <div className="h-screen max-w-screen-sm w-full">
      <div ref={mapInstance} className="w-full h-full" />
      {currentModal === 'arriving' && driverProfile && (
        <DriverIsArrivingModal
          remainingTime={5} // You can calculate this based on your logic
          Driver={driverProfile}
        />
      )}
      {currentModal === 'trip' && driverProfile && CurrentTrip && (
        <TripToDestinationModal
          Driver={driverProfile}
          FromAddress={{
            name: CurrentTrip.data.pickupAddress,
            description: '',
            lat: CurrentTrip.data.pickupLat,
            lng: CurrentTrip.data.pickupLng,
            id: 'pickup',
          }}
          ToAddress={{
            name: 'Dropoff Location',
            description: '',
            lat: dropoffLocation.lat,
            lng: dropoffLocation.lng,
            id: 'dropoff',
          }}
          DistanceInKm={CurrentTrip.data.distance}
        />
      )}
      {currentModal === 'arrived' && <ArrivedTripModal isOpen={true} onCloseModal={() => setCurrentModal(null)} />}
    </div>
  );
}
