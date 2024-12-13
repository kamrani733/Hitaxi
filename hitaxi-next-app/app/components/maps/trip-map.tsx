import React, { useEffect, useRef } from 'react';
import { useMap } from '@/app/hooks/MapProvider.client';

type Location = {
  lat: number;
  lng: number;
};

export default function TripMap() {
  const { googleMapsService, setRouteMarker, clearMarkers, mapInstance } =
    useMap(); // Access the GoogleMapsService from context

  // Mock locations
  const locations: Location[] = [
    { lat: 51.165691, lng: 10.451526 },
    { lat: 51.165691, lng: 10.471526 },
  ];

  useEffect(() => {
    const initializeMap = async () => {
      if (!googleMapsService || !mapInstance.current) return;

      const google = await googleMapsService.loadGoogleMaps();
      if (!google) return;

      const mapOptions = {
        zoom: 16,
        disableDefaultUI: true,
        center: locations[0],
        mapTypeId: 'roadmap',
        streetViewControl: false,
        mapTypeControl: false,
        zoomControl: true,
        fullscreenControl: false,
        mapId: process.env.NEXT_PUBLIC_MAPS_API_ID,
      };
      console.log(mapOptions);

      const map = new google.maps.Map(mapInstance.current, mapOptions);
      mapInstance.current = map;
    };

    initializeMap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [googleMapsService]);

  useEffect(() => {
    const setRoute = async () => {
      if (googleMapsService && setRouteMarker) {
        console.log('dsfjdlskj');
        await setRouteMarker(locations[0], locations[1]); // Set the route between two locations
      } else {
        console.error('setRouteMarker or googleMapsService is not available');
      }
    };
    setRoute();
  }, [googleMapsService, locations, setRouteMarker]);

  return (
    <div className="h-screen max-w-screen-sm w-full">
      <div ref={mapInstance} className="w-full h-full" />
    </div>
  );
}
