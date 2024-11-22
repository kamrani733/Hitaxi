import React, { useEffect, useRef, useCallback, useState } from 'react';
import RouteModal from '../modals/routemodal';
import { useMap } from '@/app/hooks/MapProvider.client';
import { useSearchParams } from 'next/navigation';
import { error } from 'console';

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
    clearMarkers,
  } = useMap();

  useEffect(() => {
    setIsClient(true); // Ensure client-side only logic
  }, []);

  const handleRedirectLocation = useCallback(async () => {
    if (clearMap || !isMapInitialized || !googleMapsService) return;

    if (paramLat && paramLng && setRouteMarker) {
      setShowRouteModal(true);
      setClearMap(false);
      const destination = {
        lat: parseFloat(paramLat),
        lng: parseFloat(paramLng),
      };
      if (destination) {
        const distance = await googleMapsService.calculateDistance(
          destination,
          {
            lat: currentLocation.lat,
            lng: currentLocation.lng,
          }
        );

        if (distance) {
          const distanceInKmCal = parseFloat(
            (distance.distance / 1000).toFixed(2)
          );
          setDistanceInKm(distanceInKmCal);
        } else {
          console.error('Distance calculation failed:', distance);
        }

        if (setRouteMarker) {
          await setRouteMarker(location, destination);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    clearMap,
    isMapInitialized,
    paramLat,
    paramLng,
    googleMapsService,
    currentLocation,
    setRouteMarker,
  ]);

  const handleRenderRouteMap = (fromAddress: any, toAddress: any) => {
    // Handle the updated addresses here, e.g., setting route markers
    clearMarkers();
    if (googleMapsService && setRouteMarker) {
      setRouteMarker(fromAddress, toAddress);
    }
  };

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
            onRendeRoute={handleRenderRouteMap}
          />
        )}
      </div>
    </>
  );
};

GoogleMap.displayName = 'GoogleMap';
export default GoogleMap;
