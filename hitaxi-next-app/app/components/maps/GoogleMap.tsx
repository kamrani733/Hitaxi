import React, { useEffect, useRef, useCallback, useState } from 'react';
import RouteModal from '../modals/routemodal';
import { useMap } from '@/app/contex/MapProvider.client';
import { useSearchParams } from 'next/navigation';

interface GoogleMapProps {
  location: { lat: number; lng: number };
  recenterView: boolean;
}

const GoogleMap = ({ location, recenterView }: GoogleMapProps) => {
  const searchParams = useSearchParams();
  const paramLat = searchParams.get('lat');
  const paramLng = searchParams.get('lng');
  const paramName = searchParams.get('name');
  const [showRouteModal, setShowRouteModal] = useState(false);
  const [isMapInitialized, setIsMapInitialized] = useState(false);

  const {
    googleMapsService,
    mapInstance,
    setRouteMarker,
    setUserLocationMarker,
  } = useMap();

  const handleRedirectLocation = useCallback(async () => {
    if (isMapInitialized) {
      setShowRouteModal(true);
      console.log('aslkj');
      if (googleMapsService && paramLat && paramLng) {
        const destination = {
          lat: parseFloat(paramLat),
          lng: parseFloat(paramLng),
        };
        console.log('hk');
        await setRouteMarker(location, destination);
      }
    }
  }, [
    googleMapsService,
    location,
    paramLat,
    paramLng,
    setRouteMarker,
    isMapInitialized,
  ]);

  useEffect(() => {
    handleRedirectLocation();
  }, [paramName, handleRedirectLocation]);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const [distanceInKm, setDistanceInKm] = useState(0);

  const initializeMap = useCallback(async () => {
    if (!googleMapsService || isMapInitialized) return;
    console.log('kjk');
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
    setIsMapInitialized(true);
    console.log(showRouteModal);
    if (!paramLat) setUserLocationMarker();
  }, [googleMapsService, location, setUserLocationMarker, isMapInitialized]);

  useEffect(() => {
    initializeMap();
  }, [initializeMap]);

  useEffect(() => {
    if (mapInstance.current) {
      mapInstance.current.setCenter(location);
      mapInstance.current.setZoom(14);
    }
  }, [location, mapInstance, recenterView]);

  return (
    <>
      <div id="map" ref={mapContainerRef} className="h-screen w-full">
        {showRouteModal && (
          <RouteModal
            distanceInKm={distanceInKm}
            fromAddress={{
              name: '',
              description: '',
              lat: location.lat,
              lng: location.lng,
              id: '0',
            }}
            toAddress={{
              name: paramName || '',
              description: '',
              lat: paramLat,
              lng: paramLng,
              id: '',
            }}
          />
        )}
      </div>
    </>
  );
};

GoogleMap.displayName = 'GoogleMap';

export default GoogleMap;
