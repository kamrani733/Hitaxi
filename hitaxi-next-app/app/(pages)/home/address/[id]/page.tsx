'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';

import BottomButtonBar from '@/app/components/layout/bottombuttonbar';
import BackNav from '@/app/components/navbars/BackNav';
import { useMap } from '@/app/contex/MapProvider.client';

export default function AddressPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const { mapInstance, googleMapsService } = useMap();
  const [location, setLocation] = useState<{
    lat: number;
    lng: number;
    name: string;
  } | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const initializeMap = async () => {
      if (!googleMapsService || !mapContainerRef.current || !location) return;

      const google = await googleMapsService.loadGoogleMaps();
      if (!google) return;

      const mapOptions = {
        zoom: 16,
        disableDefaultUI: true,
        center: location,
        mapTypeId: 'roadmap',
        streetViewControl: false,
        mapTypeControl: false,
        zoomControl: false,
        fullscreenControl: false,
        mapId: process.env.NEXT_PUBLIC_MAPS_API_ID,
      };

      const map = new google.maps.Map(mapContainerRef.current, mapOptions);
      mapInstance.current = map;
    };

    if (location) {
      initializeMap();
    }
  }, [googleMapsService, location, mapInstance]);

  useEffect(() => {
    const fetchPlaceDetails = async () => {
      if (!googleMapsService) {
        return;
      }
      try {
        const placeDetails = await googleMapsService.getPlaceDetails(params.id);
        const lat = placeDetails?.geometry?.location?.lat() ?? 0;
        const lng = placeDetails?.geometry?.location?.lng() ?? 0;
        const name = placeDetails?.name ?? '';

        setLocation({ lat, lng, name });
        console.log({ lat, lng, name });
      } catch (error) {
        console.error('Error fetching place details:', error);
      }
    };

    if (params.id && googleMapsService) {
      fetchPlaceDetails();
    }
  }, [params.id, googleMapsService]);

  useEffect(() => {
    if (location && mapInstance.current) {
      mapInstance.current.setCenter(location);
    }
  }, [location, mapInstance]);

  const handleBack = () => {
    router.push('/home');
  };

  const getDirection = () => {
    console.log('Get direction logic here');
  };

  return (
    <div className="max-w-screen-sm w-full flex h-screen flex-col">
      <BackNav headerName="Location Details" onClick={handleBack} />
      <div
        ref={mapContainerRef}
        className="max-w-screen-sm"
        style={{ width: '100%', height: '100vh', position: 'relative' }}
      />
      <BottomButtonBar onClick={getDirection} buttonText="Get Direction" />
    </div>
  );
}
