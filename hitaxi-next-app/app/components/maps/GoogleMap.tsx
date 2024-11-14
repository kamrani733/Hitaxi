import React, { useEffect, useRef, useCallback, useState } from 'react';
import RouteModal from '../modals/routemodal';
import { useMap } from '@/app/contex/MapProvider.client';
import { useSearchParams } from 'next/navigation';

interface GoogleMapProps {
  location: {
    lat: number;
    lng: number;
  }; // Adding `id` as an optional field
  recenterView: boolean;
}

const GoogleMap = ({ location, recenterView }: GoogleMapProps) => {
  // Ensure we only use searchParams if on the client side
  const [isClient, setIsClient] = useState(false); // Add state to track client-side render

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

  useEffect(() => {
    setIsClient(true); // Set to true once the component mounts on the client
  }, []);
  const [showRouteModal, setShowRouteModal] = useState(false);
  const [clearMap, setClearMap] = useState(false);

  const [isMapInitialized, setIsMapInitialized] = useState(false);

  const {
    googleMapsService,
    mapInstance,
    setRouteMarker,
    setUserLocationMarker,
    clearMarkers,
  } = useMap();

  const handleRedirectLocation = useCallback(async () => {
    if (clearMap) return;
    if (isMapInitialized) {
      if (paramLat) {
        setShowRouteModal(true);
        setClearMap(false);
        if (googleMapsService && paramLat && paramLng && setRouteMarker) {
          const destination = {
            lat: parseFloat(paramLat),
            lng: parseFloat(paramLng),
          };
          const distance = await googleMapsService.calculateDistance(
            destination,
            currentLocation
          );

          if (
            distance &&
            (typeof distance.distance === 'number' ||
              typeof distance.distance === 'string')
          ) {
            const distanceInKm = parseFloat(
              (distance.distance / 1000).toFixed(2)
            );
            setDistanceInKm(distanceInKm); // Update the state with the numeric value
          }
          if (setRouteMarker) {
            clearMarkers;
            await setRouteMarker(location, destination);
          }
        }
      }
    }
  }, [
    clearMap,
    isMapInitialized,
    paramLat,
    googleMapsService,
    paramLng,
    setRouteMarker,
    currentLocation,
    clearMarkers,
    location,
  ]);

  useEffect(() => {
    handleRedirectLocation();
  }, [paramName, handleRedirectLocation]);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const [distanceInKm, setDistanceInKm] = useState(0);

  const initializeMap = useCallback(async () => {
    if (!googleMapsService || isMapInitialized) return;
    if (!paramName) setShowRouteModal(false);
    const google = await googleMapsService.loadGoogleMaps();
    if (!google) return;

    // fetch detail of current location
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
    setIsMapInitialized(true);

    if (!paramLat) setUserLocationMarker();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const fetchPlaceDetails = async () => {
    if (googleMapsService) {
      const placeDetails = await googleMapsService.getPlaceDetailsByLatLng(
        location.lat,
        location.lng
      );
      if (
        placeDetails &&
        placeDetails.length > 0 &&
        placeDetails[0].formatted_address
      ) {
        const address = placeDetails[0]?.formatted_address; // Safe access
        const placeId = placeDetails[0]?.place_id;
        const name = placeDetails[0]?.name;
        setCurrentLocation({
          ...location,
          id: placeId,
          description: address,
        });
      } else {
        console.error('No results found for the given coordinates');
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
            fromAddress={{
              name: currentLocation.description.split(',')[0],
              description: currentLocation.description,
              lat: currentLocation.lat.toString(),
              lng: currentLocation.lng.toString(),
              id: currentLocation.id,
            }}
            toAddress={{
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
