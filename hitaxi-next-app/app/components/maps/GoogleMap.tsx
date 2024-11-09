import React, { useEffect, useRef, useCallback } from 'react';
import { UserLocationIcon } from '@/app/constants/styles';
import GoogleMapsService from '@/app/services/GoogleMapsService';

interface GoogleMapProps {
  location: { lat: number; lng: number };
  recenterView: boolean;
}

const GoogleMap: React.FC<GoogleMapProps> = ({ location, recenterView }) => {
  const mapInstance = useRef<google.maps.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  const initializeMap = useCallback(async () => {
    const google = await GoogleMapsService.getInstance().loadGoogleMaps();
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

    const map = new google.maps.Map(
      mapContainerRef.current as HTMLElement,
      mapOptions
    );
    mapInstance.current = map;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const currentLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          map.setCenter(currentLocation);

          const { AdvancedMarkerElement } = (await google.maps.importLibrary(
            'marker'
          )) as any;

          const markerElement = document.createElement('div');
          markerElement.innerHTML = UserLocationIcon;

          if (AdvancedMarkerElement) {
            new AdvancedMarkerElement({
              map,
              position: currentLocation,
              title: 'You are here!',
              content: markerElement,
            });
          }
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
    initializeMap();
  }, [initializeMap]);

  useEffect(() => {
    if (mapInstance.current) {
      mapInstance.current.setCenter(location);
      mapInstance.current.setZoom(14);
    }
  }, [location, recenterView]);

  return <div id="map" ref={mapContainerRef} className="h-screen w-full" />;
};

export default GoogleMap;
