import React, { useEffect, useRef, useCallback } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { UserLocationIcon } from '@/app/constants/styles';

interface GoogleMapProps {
  location: { lat: number; lng: number };
  recenterView: boolean;
}

const GoogleMap: React.FC<GoogleMapProps> = ({ location, recenterView }) => {
  const mapInstance = useRef<google.maps.Map | null>(null);

  const initializeMap = useCallback(async () => {
    const mapId = process.env.NEXT_PUBLIC_MAPS_API_ID;
    if (!mapId) {
      console.error(
        'No valid Map ID provided. Please check your environment variables.'
      );
      return;
    }

    const mapOptions = {
      zoom: 16,
      disableDefaultUI: true,
      center: location,
      mapTypeId: 'roadmap',
      streetViewControl: false,
      mapTypeControl: false,
      zoomControl: false,
      fullscreenControl: false,
    };

    // Use the correct library to import the AdvancedMarkerElement
    const { AdvancedMarkerElement } = (await google.maps.importLibrary(
      'marker'
    )) as any;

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
          const markerElement = document.createElement('div');
          markerElement.innerHTML = UserLocationIcon;

          // Now use the imported library to access AdvancedMarkerElement
          const maker = new AdvancedMarkerElement({
            map: map,
            position: currentLocation,
            title: 'You are here!',
            content: markerElement,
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
  }, [location]);

  useEffect(() => {
    const loader = new Loader({
      apiKey: process.env.NEXT_PUBLIC_MAPS_API_KEY as string,
      version: 'weekly', // Set to 'weekly' to use the latest version
      mapIds: [process.env.NEXT_PUBLIC_MAPS_API_ID as string],
    });

    loader
      .load()
      .then(() => {
        initializeMap();
      })
      .catch((e) => console.error('Error loading Google Maps API:', e));
  }, [initializeMap]);

  useEffect(() => {
    if (mapInstance.current) {
      mapInstance.current.setCenter(location);
      mapInstance.current.setZoom(14);
    }
  }, [location, recenterView]);

  return <div id="map" className="h-screen w-full" />;
};

export default GoogleMap;
