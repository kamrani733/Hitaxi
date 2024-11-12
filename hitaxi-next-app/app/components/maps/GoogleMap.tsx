import React, { useEffect, useRef, useCallback, useState } from 'react';
import RouteModal from '../modals/routemodal';
import { useMap } from '@/app/contex/MapProvider.client'; // Access the context

interface GoogleMapProps {
  location: { lat: number; lng: number };
  recenterView: boolean;
}

const GoogleMap = ({ location, recenterView }: GoogleMapProps) => {
  const { googleMapsService, mapInstance, setUserLocationMarker } = useMap(); // Access map instance and methods from context
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const [showRouteModal, setShowRouteModal] = useState(false);
  const [distanceInKm, setDistanceInKm] = useState(0);

  const initializeMap = useCallback(async () => {
    if (!googleMapsService) return;

    const google = await googleMapsService.loadGoogleMaps();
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
    setUserLocationMarker(); // Set user location marker
  }, [googleMapsService, location, mapInstance, setUserLocationMarker]);

  useEffect(() => {
    initializeMap();
  }, [initializeMap]);

  useEffect(() => {
    if (mapInstance.current) {
      mapInstance.current.setCenter(location);
      mapInstance.current.setZoom(14);
    }
  }, [location, recenterView]);

  return (
    <>
      <div id="map" ref={mapContainerRef} className="h-screen w-full">
        {showRouteModal && (
          <RouteModal
            distanceInKm={distanceInKm}
            fromAddress={{
              name: '',
              description: '',
              lat: '',
              lng: '',
              id: '',
            }}
            toAddress={function (): {
              name: string;
              description: string;
              lat: string;
              lng: string;
              id: string;
            } {
              throw new Error('Function not implemented.');
            }}
          />
        )}
      </div>
    </>
  );
};

GoogleMap.displayName = 'GoogleMap';

export default GoogleMap;
