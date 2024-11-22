'use client';

import React, { useEffect, useRef } from 'react';
import { useMap } from '@/app/hooks/MapProvider.client';

type AddressProp = {
  name: string;
  description: string;
  lat: string;
  lng: string;
  id: string;
};

type Props = {
  address: AddressProp;
};

export default function CustomLocation({ address }: Props) {
  const { googleMapsService, clearMarkers } = useMap();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<google.maps.Map | null>(null);
  const currentMarkerRef = useRef<google.maps.Marker | null>(null);

  useEffect(() => {
    const initializeMap = async () => {
      if (!googleMapsService || !mapContainerRef.current || !address) return;

      const google = await googleMapsService.loadGoogleMaps();
      if (!google) return;

      // Convert lat and lng to numbers
      const latitude = parseFloat(address.lat);
      const longitude = parseFloat(address.lng);

      // Validate coordinates
      if (isNaN(latitude) || isNaN(longitude)) {
        console.error('Invalid coordinates: lat or lng is not a number');
        return;
      }

      const mapOptions = {
        zoom: 16,
        disableDefaultUI: true,
        center: { lat: latitude, lng: longitude },
        mapTypeId: 'roadmap',
        streetViewControl: false,
        mapTypeControl: false,
        zoomControl: false,
        fullscreenControl: false,
        mapId: process.env.NEXT_PUBLIC_MAPS_API_ID,
      };

      const map = new google.maps.Map(mapContainerRef.current, mapOptions);
      mapInstance.current = map;

      // Add click listener to map
      map.addListener('click', (event: google.maps.MapMouseEvent) => {
        if (event.latLng) {
          const clickedLatLng = event.latLng;

          // Clear existing marker
          if (currentMarkerRef.current) {
            currentMarkerRef.current.setMap(null);
          }

          // Create a new marker
          const marker = new google.maps.Marker({
            position: clickedLatLng,
            map: map,
            title: 'Selected Location',
          });

          // Update the marker reference
          currentMarkerRef.current = marker;

          // Optional: Log the clicked location
          console.log('Clicked location:', {
            lat: clickedLatLng.lat(),
            lng: clickedLatLng.lng(),
          });
        }
      });
    };

    initializeMap();
  }, [googleMapsService, address]);

  return <div ref={mapContainerRef} className="w-full h-screen z-200" />;
}
