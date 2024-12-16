'use client';
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
} from 'react';
import GoogleMapsService from '@/app/core/services/GoogleMapsService';
type Address = {
  name: string;
  description: string;
  id: string;
  lat: string;
  lng: string;
  distance: number;
};
const MapContext = createContext<any>(null);

export const MapProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [googleMapsService, setGoogleMapsService] =
    useState<GoogleMapsService | null>(null);
  const mapInstance = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const [distanceInKm, setDistanceInKm] = useState(0);
  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number;
    lng: number;
    id?: string;
  } | null>(null); // New state for selected marker
  const userLocationMarkerRef = useRef<google.maps.Marker | null>(null); // Separate reference for user location marker
  const [fromAddress, setFromAddress] = useState<Address | null>(null);
  const [toAddress, setToAddress] = useState<Address | null>(null);

  const updateAddresses = (
    from: {
      name: string;
      description: string;
      id: string;
      lat: string;
      lng: string;
      distance: number; // Include the distance
    },
    to: {
      name: string;
      description: string;
      id: string;
      lat: string;
      lng: string;
      distance: number; // Include the distan
    }
  ) => {
    setFromAddress(from);
    setToAddress(to);
  };

  const setCurrentLocation = (location: {
    lat: number;
    lng: number;
    id: string;
  }) => {
    setSelectedLocation(location);
  };

  const clearMarkers = () => {
    markersRef.current.forEach((marker) => {
      if (marker !== userLocationMarkerRef.current) {
        marker.setMap(null);
      }
    });
    markersRef.current = markersRef.current.filter(
      (marker) => marker === userLocationMarkerRef.current
    ); // Keep only the user location marker
  };

  const clearMap = () => {
    // Clear all markers including the user location marker
    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current = [];
    if (userLocationMarkerRef.current) {
      userLocationMarkerRef.current.setMap(null);
      userLocationMarkerRef.current = null;
    }
  };

  const getCurrentLocation = async () => {
    if (googleMapsService) {
      try {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(async (position) => {
            const currentLocation = {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            };

            setSelectedLocation(currentLocation);
            return location;
          });
        }
      } catch (error) {
        console.error('Error getting current location:', error);
      }
    }
  };

  // Function to set route markers
  const setRouteMarker = async (
    fromAddress: { lat: number; lng: number },
    toAddress: { lat: number; lng: number },
    isTripRouter: boolean = false // Default value is set here
  ) => {
    if (!mapInstance.current || !googleMapsService) return;
    // Remove previous markers
    clearMarkers();
    const google = await googleMapsService.loadGoogleMaps();
    if (!google) return;

    const fromLatLng = new google.maps.LatLng(fromAddress.lat, fromAddress.lng);
    const toLatLng = new google.maps.LatLng(toAddress.lat, toAddress.lng);
    const { AdvancedMarkerElement }: any =
      await google.maps.importLibrary('marker');

    const originLocationIcon = document.createElement('img');
    isTripRouter
      ? (originLocationIcon.src = '/svg/trip/trip-origin-icon.svg')
      : (originLocationIcon.src = '/svg/trip/origin-icon.svg');
    const originMarker = new AdvancedMarkerElement({
      map: mapInstance.current,
      position: fromLatLng,
      title: 'From Address',
      content: originLocationIcon,
    });

    const destinationLocationIcon = document.createElement('img');
    destinationLocationIcon.src = '/svg/trip/destination-icon.svg';
    const destinationMarker = new AdvancedMarkerElement({
      map: mapInstance.current,
      position: toLatLng,
      title: 'To Address',
      content: destinationLocationIcon,
    });

    markersRef.current.push(originMarker, destinationMarker);

    const directionsService = new google.maps.DirectionsService();
    const directionsRenderer = new google.maps.DirectionsRenderer({
      suppressMarkers: true,
      polylineOptions: {
        strokeColor: '#FEBB1B',
        strokeOpacity: 1.0,
        strokeWeight: 4,
      },
    });
    directionsRenderer.setMap(mapInstance.current);

    directionsService.route(
      {
        origin: fromLatLng,
        destination: toLatLng,
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === google.maps.DirectionsStatus.OK) {
          directionsRenderer.setDirections(result);
          const route = result?.routes[0];
          if (route && route.legs[0]) {
            const distanceInMeters = route.legs[0].distance?.value;
            if (distanceInMeters) setDistanceInKm(distanceInMeters / 1000); // Convert to km
          }
        } else {
          console.error('Directions request failed due to ' + status);
        }
      }
    );

    // Fit map bounds to the markers
    const bounds = new google.maps.LatLngBounds();
    bounds.extend(fromLatLng);
    bounds.extend(toLatLng);
    mapInstance.current.fitBounds(bounds);
  };

  const AddCustomLocationMarker = async (Address: Address) => {
    if (!mapInstance.current) return;
    const { AdvancedMarkerElement }: any =
      await google.maps.importLibrary('marker');
    const UserLocationIcon = document.createElement('img');
    UserLocationIcon.src = '/svg/address/add-address-icon.svg';
    const userMarker = new AdvancedMarkerElement({
      map: mapInstance.current,
      position: { lat: Address.lat, lng: Address.lng },
      title: 'You are here!',
      content: UserLocationIcon,
    });

    markersRef.current.push(userMarker);
  };

  const setUserLocationMarker = async () => {
    if (!mapInstance.current || !googleMapsService) return;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const currentLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        mapInstance.current?.setCenter(currentLocation);

        const { AdvancedMarkerElement }: any =
          await google.maps.importLibrary('marker');

        // clearMarkers();
        const UserLocationIcon = document.createElement('img');
        UserLocationIcon.src = '/svg/user-location-icon.svg';

        const userMarker = new AdvancedMarkerElement({
          map: mapInstance.current,
          position: currentLocation,
          title: 'You are here!',
          content: UserLocationIcon,
        });

        markersRef.current.push(userMarker);
        setSelectedLocation(currentLocation); // Update selected location in context

        userLocationMarkerRef.current = userMarker; // Update the reference
      });
    }
  };

  useEffect(() => {
    const initializeMap = async () => {
      const service = GoogleMapsService.getInstance();
      const google = await service.loadGoogleMaps(); // Ensure google is loaded properly
      if (!google) {
        console.error('Google Maps API failed to load.');
        return;
      }
      setGoogleMapsService(service); // Only set after it's loaded
    };

    initializeMap();
  }, []);

  return (
    <MapContext.Provider
      value={{
        googleMapsService,
        selectedLocation,
        setRouteMarker,
        updateAddresses,
        mapInstance,
        setUserLocationMarker,
        getCurrentLocation,
        distanceInKm,
        fromAddress,
        toAddress,
        clearMarkers,
        setCurrentLocation,
        AddCustomLocationMarker,
      }}
    >
      {children}
    </MapContext.Provider>
  );
};

export const useMap = () => useContext(MapContext);
