import React, { useEffect } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { darkModeStyle } from '@/app/constants/styles';
const GoogleMap = () => {
  useEffect(() => {
    const loader = new Loader({
      apiKey: process.env.NEXT_PUBLIC_MAPS_API_KEY as string,
      version: 'beta',
    });

    loader
      .load()
      .then(() => {
        initializeMap();
      })
      .catch((e) => console.error('Error loading Google Maps API:', e));
  }, []);

  const initializeMap = async () => {
    // Styles a map in night mode.
    const map = new window.google.maps.Map(
      document.getElementById('map') as HTMLElement,
      {
        center: { lat: 40.674, lng: -73.945 },
        zoom: 14,
        mapTypeId: 'roadmap',
        streetViewControl: true,
        mapTypeControl: false,
        zoomControl: false,
        styles: darkModeStyle, // Apply dark mode style here
      }
    );

    const marker = new window.google.maps.marker.AdvancedMarkerElement({
      position: { lat: -34.397, lng: 150.644 },
      map: map,
    });
  };

  return <div id="map" style={{ height: '500px', width: '100%' }} />;
};

export default GoogleMap;
