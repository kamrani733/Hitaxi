'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';

import BottomButtonBar from '@/app/components/layout/bottombuttonbar';
import { useMap } from '@/app/contex/MapProvider.client';

type addressProp = {
  name: string;
  description: string;
  lat: number;
  lng: number;
  id: string;
};

type Props = {
  onSubmit?: (destination: string) => void;
  address: addressProp;
};

export default function CustomLocation({ onSubmit, address }: Props) {
  const { mapInstance, googleMapsService } = useMap();
  const [location, setLocation] = useState<{
    lat: number;
    lng: number;
    name: string;
    id: string;
    description: string;
  } | null>(null);
  const { clearMarkers } = useMap();
  const [marker, setMarker] = useState<google.maps.Marker | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const [isMarkerPlaced, setIsMarkerPlaced] = useState(false);
  const Initlocation = { lat: address.lat, lng: address.lng };

  // Initialize the map
  useEffect(() => {
    const initializeMap = async () => {
      if (!googleMapsService || !mapContainerRef.current || !location) return;
      const google = await googleMapsService.loadGoogleMaps();
      if (!google) return;

      const mapOptions = {
        zoom: 16,
        disableDefaultUI: true,
        center: Initlocation,
        mapTypeId: 'roadmap',
        streetViewControl: false,
        mapTypeControl: false,
        zoomControl: false,
        fullscreenControl: false,
        mapId: process.env.NEXT_PUBLIC_MAPS_API_ID,
      };
      const map = new google.maps.Map(mapContainerRef.current, mapOptions);
      mapInstance.current = map;
      clearMarkers();
    };

    initializeMap();
  }, [googleMapsService, location, mapInstance]);

  // Event listener for map clicks
  useEffect(() => {
    const handleMapClick = (e: google.maps.MapMouseEvent) => {
      if (isMarkerPlaced) {
        marker?.setMap(null); // Remove previous marker if it exists
      }

      const clickedLocation = {
        lat: e.latLng.lat(),
        lng: e.latLng.lng(),
      };

      // Create a new marker at the clicked position
      const newMarker = new google.maps.Marker({
        position: clickedLocation,
        map: mapInstance.current,
        title: 'Selected Location',
      });

      setMarker(newMarker); // Update the state with the new marker
      setIsMarkerPlaced(true); // Marker has been placed
    };

    if (mapInstance.current) {
      google.maps.event.addListener(
        mapInstance.current,
        'click',
        handleMapClick
      );
    }

    return () => {
      if (mapInstance.current) {
        google.maps.event.clearListeners(mapInstance.current, 'click');
      }
    };
  }, [googleMapsService, mapInstance, isMarkerPlaced]);

  // Handle the back button click to remove the marker
  const handleBackButtonClick = () => {
    if (marker) {
      marker.setMap(null); // Remove the marker from the map
      setMarker(null); // Clear the marker state
      setIsMarkerPlaced(false); // Reset marker placed state
    }
  };

  return (
    <div className="max-w-screen-sm w-full flex h-screen flex-col">
      <div
        ref={mapContainerRef}
        className="fixed z-250 max-w-screen-sm w-full h-screen"
      />
    </div>
  );
}
