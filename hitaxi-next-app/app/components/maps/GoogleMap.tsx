'use client';
import React, { useEffect, useRef } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

type GoogleMapProps = {
  location: { lat: number; lng: number } | null;
};

export default function GoogleMap({ location }: GoogleMapProps) {
  const mapRef = useRef(null);

  useEffect(() => {
    const initializeMap = async (location) => {
      const loader = new Loader({
        apiKey: process.env.NEXT_PUBLIC_MAPS_API_KEY as string,
        version: 'quarterly',
      });
      const google = await loader.load();
      const map = new google.maps.Map(mapRef.current, {
        center: location,
        zoom: 14,
        mapTypeId: 'roadmap',
        streetViewControl: true,
      });
      // Replace with your SVG icon
      const svgIcon = {
        path: 'M12 2C6.48 2 2 6.48 2 12c0 4.67 7 10 10 10s10-5.33 10-10c0-5.52-4.48-10-10-10zm0 15c-2.5 0-4.5-2-4.5-4.5S9.5 8 12 8s4.5 2 4.5 4.5S14.5 17 12 17z', // Example SVG path
        fillColor: '#FF0000', // Change to your preferred color
        fillOpacity: 1,
        scale: 1,
        strokeColor: 'white',
        strokeWeight: 1,
      };

      new google.maps.Marker({ position: location, map, icon: svgIcon });
    };

    if (location) {
      initializeMap(location);
    }
  }, [location]);

  return (
    <div>
      <div
        ref={mapRef}
        className="map-container bg-blue-950 w-full text-white h-screen max-w-screen-sm flex justify-between flex-col-reverse"
      >
        {location ? 'Loading Map...' : 'Fetching Location...'}
      </div>
    </div>
  );
}
