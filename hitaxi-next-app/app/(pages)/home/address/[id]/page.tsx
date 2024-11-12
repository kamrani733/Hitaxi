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

      const { AdvancedMarkerElement } =
        await google.maps.importLibrary('marker');

      // Create the destination icon
      const destinationLocationIcon = document.createElement('img');
      destinationLocationIcon.src = '/svg/destination-icon.svg';

      // Add the marker
      new AdvancedMarkerElement({
        map: mapInstance.current,
        position: { lat: location.lat, lng: location.lng },
        title: 'You are here!',
        content: destinationLocationIcon,
      });
      const labelMarkerIcon = {
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" width="200" height="50">
            <rect x="35" y="10" rx="5" ry="5" width="70" height="20" fill="#FEBB1B" stroke="gray" stroke-width="1"/>
            <text x="40" y="25" font-size="13" fill="black">${location.name}</text>
          </svg>
        `)}`,
        scaledSize: new google.maps.Size(200, 50), // Adjusted to match your desired size
        anchor: new google.maps.Point(75, 85), // This positions the label above the marker
      };

      // Add the marker with the custom icon
      new google.maps.Marker({
        position: { lat: location.lat, lng: location.lng },
        map: mapInstance.current,
        icon: labelMarkerIcon,
        title: location.name,
      });
      // Add a label beside the marker
    };

    if (location) {
      initializeMap();
    }
  }, [googleMapsService, location, mapInstance]);

  useEffect(() => {
    const fetchPlaceDetails = async () => {
      if (!googleMapsService) return;

      try {
        const placeDetails = await googleMapsService.getPlaceDetails(params.id);
        const lat = placeDetails?.geometry?.location?.lat() ?? 0;
        const lng = placeDetails?.geometry?.location?.lng() ?? 0;
        const name = placeDetails?.name ?? '';

        setLocation({ lat, lng, name });
      } catch (error) {
        console.error('Error fetching place details:', error);
      }
    };

    if (params.id && googleMapsService) {
      fetchPlaceDetails();
    }
  }, [params.id, googleMapsService]);

  const handleBack = () => {
    router.push('/home');
  };

  const getDirection = () => {
    console.log('Get direction logic here');
  };

  return (
    <div className="max-w-screen-sm w-full flex h-screen flex-col">
      <BackNav headerName="Location Details" onClick={handleBack} />
      <div ref={mapContainerRef} className="max-w-screen-sm w-full h-screen" />
      <BottomButtonBar onClick={getDirection} buttonText="Get Direction" />
    </div>
  );
}
