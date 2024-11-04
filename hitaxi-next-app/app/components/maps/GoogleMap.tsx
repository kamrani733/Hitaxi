import React, { useEffect, useRef } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { UserLocationIcon } from '@/app/constants/styles';

interface GoogleMapProps {
  location: { lat: number; lng: number };
  recenterView: boolean; // Add zoom level as a prop
}

const GoogleMap: React.FC<GoogleMapProps> = ({ location, recenterView }) => {
  const mapInstance = useRef<google.maps.Map | null>(null);

  useEffect(() => {
    const loader = new Loader({
      apiKey: process.env.NEXT_PUBLIC_MAPS_API_KEY as string,
      version: 'beta',
      mapIds: process.env.NEXT_PUBLIC_MAPS_API_ID as string,
    });

    loader
      .load()
      .then(() => {
        initializeMap();
      })
      .catch((e) => console.error('Error loading Google Maps API:', e));
  }, []);

  useEffect(() => {
    if (mapInstance.current) {
      // Update map center and zoom level when location or zoom changes
      mapInstance.current.setCenter(location);
      mapInstance.current.setZoom(14);
    }
  }, [recenterView]);

  const initializeMap = async () => {
    const mapId = process.env.NEXT_PUBLIC_MAPS_API_ID;
    if (!mapId) {
      console.error(
        'No valid Map ID provided. Please check your environment variables.'
      );
      return;
    }

    const mapOptions = {
      zoom: 14,
      disableDefaultUI: true,
      center: location,
      mapTypeId: 'roadmap',
      streetViewControl: false,
      mapTypeControl: false,
      zoomControl: false,
      fullscreenControl: false,
    };

    const { AdvancedMarkerElement } =
      await window.google.maps.importLibrary('marker');
    const map = new window.google.maps.Map(
      document.getElementById('map') as HTMLElement,
      { ...mapOptions, mapId }
    );
    mapInstance.current = map;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const currentLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };

          map.setCenter(currentLocation);
          // Create a custom HTML element for the marker
          const markerElement = document.createElement('div');
          markerElement.innerHTML = UserLocationIcon; // Replace this SVG with your own

          // Create the AdvancedMarkerElement
          const marker = new AdvancedMarkerElement({
            map: map,
            position: currentLocation,
            title: 'You are here!',
            content: markerElement, // Use the custom HTML element as content
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          map.setCenter({ lat: 40.674, lng: -73.945 });
        }
      );
    } else {
      console.error('Geolocation API not supported');
      map.setCenter({ lat: 40.674, lng: -73.945 });
    }
  };

  return <div id="map" className="h-screen w-full" />;
};

export default GoogleMap;
