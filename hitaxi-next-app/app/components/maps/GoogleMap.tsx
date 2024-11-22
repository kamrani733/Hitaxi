import React, { useEffect, useRef, useCallback, useState } from 'react';
import RouteModal from '../modals/routemodal';
import { useMap } from '@/app/hooks/MapProvider.client';
import { useSearchParams } from 'next/navigation';

interface GoogleMapProps {
  location: {
    lat: number;
    lng: number;
  };
  recenterView: boolean;
}

const GoogleMap = ({ location, recenterView }: GoogleMapProps) => {
  const [isClient, setIsClient] = useState(false);
  const searchParams = useSearchParams();
  const paramLat = isClient ? searchParams.get('lat') : null;
  const paramLng = isClient ? searchParams.get('lng') : null;
  const paramName = isClient ? searchParams.get('name') : null;
  const paramId = isClient ? searchParams.get('id') : null;
  const paramDescription = isClient ? searchParams.get('description') : null;
  const [currentLocation, setCurrentLocation] = useState({
    lat: 0,
    lng: 0,
    id: '',
    description: '',
  });

  const [showRouteModal, setShowRouteModal] = useState(false);
  const [clearMap, setClearMap] = useState(false);
  const [isMapInitialized, setIsMapInitialized] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const [distanceInKm, setDistanceInKm] = useState(0);
  const {
    googleMapsService,
    mapInstance,
    setRouteMarker,
    setUserLocationMarker,
  } = useMap();

  useEffect(() => {
    setIsClient(true); // Ensure client-side only logic
  }, []);
  const handleRedirectLocation = useCallback(async () => {
    // Only proceed if we haven't cleared the map, the map is initialized, and googleMapsService is available
    if (clearMap || !isMapInitialized || !googleMapsService) return;

    // Check if lat and lng are available before proceeding
    if (paramLat && paramLng && setRouteMarker) {
      setShowRouteModal(true); // This triggers re-render, make sure it's necessary
      setClearMap(false); // Ensure we aren't resetting the map unnecessarily

      const destination = {
        lat: parseFloat(paramLat),
        lng: parseFloat(paramLng),
      };

      // Calculate the distance if destination is set
      const distance = await googleMapsService.calculateDistance(
        destination,
        currentLocation
      );

      // Update state only if necessary (avoid updating unnecessarily)
      if (distance?.distance) {
        const routedistanceInKm = parseFloat(distance.distance) / 1000;
        setDistanceInKm(routedistanceInKm);
      }

      // Set the route marker and user location marker
      if (setRouteMarker) {
        await setRouteMarker(location, destination);
        setUserLocationMarker();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    clearMap,
    isMapInitialized,
    googleMapsService,
    paramLat,
    paramLng,
    setRouteMarker,
    currentLocation,
  ]);

  useEffect(() => {
    // Only trigger handleRedirectLocation if paramLat and paramLng are present
    if (paramLat && paramLng) {
      handleRedirectLocation();
    }
  }, [paramLat, paramLng, handleRedirectLocation]);

  const initializeMap = async () => {
    if (googleMapsService && !isMapInitialized) {
      const google = await googleMapsService.loadGoogleMaps();
      if (!google) return;

      if (location && googleMapsService) {
        fetchPlaceDetails();
      }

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
      if (!paramLat) setUserLocationMarker();
      setIsMapInitialized(true); // Set the map as initialized
    }
  };

  useEffect(() => {
    if (isClient && !isMapInitialized) {
      initializeMap(); // Initialize the map only once
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isClient,
    isMapInitialized,
    googleMapsService,
    location,
    setUserLocationMarker,
  ]);

  const fetchPlaceDetails = async () => {
    if (googleMapsService) {
      const placeDetails = await googleMapsService.getPlaceDetailsByLatLng(
        location.lat,
        location.lng
      );
      if (placeDetails?.length > 0) {
        const { formatted_address, place_id, name } = placeDetails[0];
        setCurrentLocation({
          ...location,
          id: place_id,
          description: formatted_address,
        });
      }
    }
  };

  const toggleAddresshandle = () => {
    setShowRouteModal(false);
    setClearMap(true);
  };

  return (
    <>
      <div id="map" ref={mapContainerRef} className="h-screen w-full">
        {showRouteModal && (
          <RouteModal
            toggleAddressInput={toggleAddresshandle}
            distanceInKm={distanceInKm}
            initialFromAddress={{
              name: currentLocation.description.split(',')[0],
              description: currentLocation.description,
              lat: currentLocation.lat.toString(),
              lng: currentLocation.lng.toString(),
              id: currentLocation.id,
            }}
            initialToAddress={{
              name: paramName ?? '',
              description: paramDescription ?? '',
              lat: paramLat ?? '',
              lng: paramLng ?? '',
              id: paramId ?? '',
            }}
          />
        )}
      </div>
    </>
  );
};

GoogleMap.displayName = 'GoogleMap';
export default GoogleMap;
