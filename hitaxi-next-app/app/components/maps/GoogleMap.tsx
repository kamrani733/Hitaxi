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

      const darkModeStyle = [
        { elementType: 'geometry', stylers: [{ color: '#212121' }] },
        { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
        { elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
        { elementType: 'labels.text.stroke', stylers: [{ color: '#212121' }] },
        {
          featureType: 'administrative',
          elementType: 'geometry',
          stylers: [{ color: '#757575' }],
        },
        {
          featureType: 'administrative.country',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#9e9e9e' }],
        },
        {
          featureType: 'administrative.land_parcel',
          stylers: [{ visibility: 'off' }],
        },
        {
          featureType: 'administrative.locality',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#bdbdbd' }],
        },
        {
          featureType: 'poi',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#757575' }],
        },
        {
          featureType: 'poi.park',
          elementType: 'geometry',
          stylers: [{ color: '#181818' }],
        },
        {
          featureType: 'poi.park',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#616161' }],
        },
        {
          featureType: 'poi.park',
          elementType: 'labels.text.stroke',
          stylers: [{ color: '#1b1b1b' }],
        },
        {
          featureType: 'road',
          elementType: 'geometry.fill',
          stylers: [{ color: '#2c2c2c' }],
        },
        {
          featureType: 'road',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#8a8a8a' }],
        },
        {
          featureType: 'road.arterial',
          elementType: 'geometry',
          stylers: [{ color: '#373737' }],
        },
        {
          featureType: 'road.highway',
          elementType: 'geometry',
          stylers: [{ color: '#3c3c3c' }],
        },
        {
          featureType: 'road.highway.controlled_access',
          elementType: 'geometry',
          stylers: [{ color: '#4e4e4e' }],
        },
        {
          featureType: 'road.local',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#616161' }],
        },
        {
          featureType: 'transit',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#757575' }],
        },
        {
          featureType: 'water',
          elementType: 'geometry',
          stylers: [{ color: '#000000' }],
        },
        {
          featureType: 'water',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#3d3d3d' }],
        },
      ];

      const map = new google.maps.Map(mapRef.current, {
        center: location,
        zoom: 14,
        mapTypeId: 'roadmap',
        streetViewControl: false,
        mapTypeControl: false,
        zoomControl: false,
        styles: darkModeStyle, // Apply dark mode style here
      });

      const svgIcon = {
        path: 'M12 2C6.48 2 2 6.48 2 12c0 4.67 7 10 10 10s10-5.33 10-10c0-5.52-4.48-10-10-10zm0 15c-2.5 0-4.5-2-4.5-4.5S9.5 8 12 8s4.5 2 4.5 4.5S14.5 17 12 17z',
        fillColor: '#FF0000',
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
    <div
      ref={mapRef}
      className="w-full max-w-screen-sm fixed bg-dark-2 h-screen "
    >
      {location ? 'Loading Map...' : 'Fetching Location...'}
    </div>
  );
}
