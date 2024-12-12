import React, {
  useEffect,
  useRef,
  useCallback,
  useState,
  useMemo,
} from 'react';
import RouteModal from '../modals/route-modal';
import { useMap } from '@/app/hooks/MapProvider.client';
import { useSearchParams, useRouter } from 'next/navigation';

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
  const router = useRouter();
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

  const {
    googleMapsService,
    mapInstance,
    setRouteMarker,
    toAddress,
    fromAddress,
    setUserLocationMarker,
    getCurrentLocation,
    selectedLocation,
  } = useMap();

  useEffect(() => {
    setIsClient(true); // Ensure client-side only logic
  }, []);

  const handleRedirectLocation = useCallback(async () => {
    if (clearMap || !isMapInitialized || !googleMapsService) return;
    if (!toAddress || !fromAddress) {
      router.push('/home'); // Redirect to home if toAddress or fromAddress is null
      setShowRouteModal(false);
      setClearMap(false);
      setUserLocationMarker();
      return;
    }
    if (paramId && setRouteMarker) {
      if (setRouteMarker) {
        console.log(fromAddress, toAddress);
        await setRouteMarker(
          {
            lat: parseFloat(fromAddress.lat),
            lng: parseFloat(fromAddress.lng),
          },
          {
            lat: parseFloat(toAddress.lat),
            lng: parseFloat(toAddress.lng),
          }
        );
        setShowRouteModal(true);
        setClearMap(false);
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMapInitialized, googleMapsService, currentLocation]);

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
    if (isMapInitialized) {
      if (mapInstance.current) {
        if (selectedLocation)
          mapInstance.current.setCenter({
            lat: selectedLocation.lat,
            lng: selectedLocation.lng,
          });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMapInitialized, recenterView]);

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
    recenterView,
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
        {showRouteModal &&
          currentLocation.description != '' &&
          toAddress.distance != 0 && (
            <RouteModal
              toggleAddressInput={toggleAddresshandle}
              initDistanceInKm={toAddress.distance}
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
