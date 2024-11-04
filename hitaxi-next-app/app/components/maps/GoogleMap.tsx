import React, { useEffect } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { darkModeStyle } from '@/app/constants/styles';

const GoogleMap = () => {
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
      center: { lat: 40.674, lng: -73.945 }, // Default center if geolocation fails
      mapTypeId: 'roadmap',
      streetViewControl: true,
      mapTypeControl: false,
      zoomControl: false,
      styles: darkModeStyle,
    };

    const { AdvancedMarkerElement } =
      await window.google.maps.importLibrary('marker');

    const map = new window.google.maps.Map(
      document.getElementById('map') as HTMLElement,
      { ...mapOptions, mapId }
    );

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
          markerElement.innerHTML = `
            <svg version="1.2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="200" height="200">
            <title>Ellipse-svg</title>
            <defs>
              <image class="s0" width="140" height="140" id="img1" href="data:image/png;base64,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"/>
              <image  width="60" height="60" id="img2" href="data:image/png;base64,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"/>
            </defs>
            <style>
              .s0 { opacity: .2;fill: #febb1b }
            </style>
            <path class="s0" d="m150 300c-83 0-150-67.1-150-150 0-83 67-150 150-150 82.9 0 150 67 150 150 0 82.9-67.1 150-150 150z"/>
            <use id="Layer 2" href="#img1" x="80" y="80"/>
            <use id="Layer 1" href="#img2" x="120" y="120"/>
          </svg>`; // Replace this SVG with your own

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
