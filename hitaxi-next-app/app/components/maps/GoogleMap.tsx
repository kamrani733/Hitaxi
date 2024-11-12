import React, { useEffect, useRef, useCallback, useState } from 'react';
import RouteModal from '../modals/routemodal';
import { useMap } from '@/app/contex/MapProvider.client'; // Use the context here

interface GoogleMapProps {
  location: { lat: number; lng: number };
  recenterView: boolean;
}

export interface GoogleMapRef {
  setMarkers: (
    fromAddress: { lat: number; lng: number } | null,
    toAddress: { lat: number; lng: number } | null
  ) => void;
}

const GoogleMap = ({ location, recenterView }: GoogleMapProps) => {
  const { googleMapsService, mapInstance, setUserLocationMarker } = useMap(); // Access mapInstance and setMarker from context

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const [showRouteModal, setShowRouteModal] = useState(false);
  const [toAddress, setToAddress] = useState<any>(null);
  const [fromAddress, setFromAddress] = useState<any>(null);
  const [distanceInKm, setdistanceInKm] = useState(0);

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
    setUserLocationMarker();
  }, [googleMapsService, location, setUserLocationMarker]);

  useEffect(() => {
    initializeMap();
  }, [initializeMap]);

  const countinueToOrderHandler = () => {
    setShowRouteModal(false);
  };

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
            onSubmit={countinueToOrderHandler}
            fromAddress={fromAddress}
            toAddress={toAddress}
            distanceInKm={distanceInKm}
          />
        )}
      </div>
    </>
  );
};

GoogleMap.displayName = 'GoogleMap';

export default GoogleMap;
