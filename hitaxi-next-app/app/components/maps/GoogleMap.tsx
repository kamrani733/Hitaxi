import React, { useEffect, useRef } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { UserLocationIcon } from '@/app/constants/styles';

interface GoogleMapProps {
  location: { lat: number; lng: number };
  recenterView: boolean;
}

const GoogleMap: React.FC<GoogleMapProps> = ({ location, recenterView }) => {
  const mapInstance = useRef<google.maps.Map | null>(null);
  const mapId = process.env.NEXT_PUBLIC_MAPS_API_ID;
  if (!mapId) {
    console.error(
      'No valid Map ID provided. Please check your environment variables.'
    );
  }

  useEffect(() => {
    const loader = new Loader({
      apiKey: process.env.NEXT_PUBLIC_MAPS_API_KEY as string,
      version: 'beta',
    });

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
            const markerElement = document.createElement('div');
            markerElement.innerHTML = UserLocationIcon;

            new AdvancedMarkerElement({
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
    };

    loader
      .load()
      .then(() => {
        initializeMap();
      })
      .catch((e) => console.error('Error loading Google Maps API:', e));
  }, [location]); // Include location to reinitialize the map when it changes

  useEffect(() => {
    if (mapInstance.current) {
      mapInstance.current.setCenter(location);
      mapInstance.current.setZoom(14);
    }
  }, [location, recenterView]); // Ensure the map re-centers and zooms on changes

  return <div id="map" className="h-screen w-full" />;
};

export default GoogleMap;
