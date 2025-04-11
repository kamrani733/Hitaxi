'use client';
import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import GoogleMapsService from '@/app/core/services/GoogleMapsService';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
type Address = {
  name: string;
  description: string;
  id: string;
  lat: string;
  lng: string;
  distance: number;
};
const MapContext = createContext<any>(null);

export const MapProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { User, isLoading, isError } = useGetUser(); // Get the user data

  const [googleMapsService, setGoogleMapsService] = useState<GoogleMapsService | null>(null);
  const mapInstance = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const [distanceInKm, setDistanceInKm] = useState(0);
  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number;
    lng: number;
    id?: string;
  } | null>(null); // New state for selected marker
  const directionsRendererRef = useRef<google.maps.DirectionsRenderer | null>(null);
  const userLocationMarkerRef = useRef<google.maps.Marker | null>(null); // Separate reference for user location marker
  const [fromAddress, setFromAddress] = useState<Address | null>(null);
  const [toAddress, setToAddress] = useState<Address | null>(null);
  const addressIsUpdating = useRef(false);

  const clearDirections = () => {
    if (directionsRendererRef.current) {
      directionsRendererRef.current.set('directions', null);
    }
  };

  const updateAddresses = (from: Address, to: Address) => {
    addressIsUpdating.current = true;
    setFromAddress(from);
    setToAddress(to);
  };

  const setCurrentLocation = (location: { lat: number; lng: number; id: string }) => {
    setSelectedLocation(location);
  };

  const clearMarkers = () => {
    markersRef.current.forEach((marker) => {
      if (marker !== userLocationMarkerRef.current) {
        marker.setMap(null);
      }
    });
    markersRef.current = markersRef.current.filter((marker) => marker === userLocationMarkerRef.current); // Keep only the user location marker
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

  const changeCurrentLocation = async (location: { lat: number; lng: number; id: string }) => {
    if (!mapInstance.current || !googleMapsService || !selectedLocation || !User) return;
    clearMap();
    setSelectedLocation(location);

    // Set the map center to the current location
    if (mapInstance.current && typeof mapInstance.current.setCenter === 'function') {
      mapInstance.current.setCenter({
        lat: location.lat,
        lng: location.lng,
      });
      mapInstance.current?.setZoom(15); // Example zoom level (15)
    } else {
      mapInstance.current.setCenter(
        new google.maps.LatLng({
          lat: location.lat,
          lng: location.lng,
        })
      );
      mapInstance.current?.setZoom(15); // Example zoom level (15)

      console.warn('Map instance is not available.');
    }

    const { AdvancedMarkerElement }: any = await google.maps.importLibrary('marker');

    // Create the user location marker
    const markerContent = document.createElement('div');

    markerContent.classList.add(
      'flex',
      'justify-center',
      'items-center',
      'border-opacity-25',
      'border-[12px]',
      'border-yellow-200',
      'rounded-full'
    );

    const innerContent = document.createElement('span');
    innerContent.classList.add('flex', 'justify-center', 'items-center', 'p-[5px]', 'bg-primary', 'rounded-full');

    const image = document.createElement('img');
    image.src = User.profileImageUrl || '/svg/user-location-icon.svg';
    image.alt = 'User Location';
    image.classList.add('w-[40px]', 'h-[40px]', 'object-cover', 'rounded-full');

    // Append image to inner content, and inner content to the outer container
    innerContent.appendChild(image);
    markerContent.appendChild(innerContent);

    const userMarker = new AdvancedMarkerElement({
      map: mapInstance.current,
      position: location,
      title: 'You are here!',
      content: markerContent,
    });

    markersRef.current.push(userMarker);
    userLocationMarkerRef.current = userMarker; // Update the reference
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
    isTripRouter: boolean = false
  ) => {
    if (!mapInstance.current || !googleMapsService) return;

    // Remove previous markers
    clearMarkers();
    clearDirections();

    const google = await googleMapsService.loadGoogleMaps();
    if (!google) return;

    const fromLatLng = new google.maps.LatLng(fromAddress.lat, fromAddress.lng);
    const toLatLng = new google.maps.LatLng(toAddress.lat, toAddress.lng);
    const { AdvancedMarkerElement }: any = await google.maps.importLibrary('marker');

    // Create or update origin marker
    const originLocationIcon = document.createElement('img');
    originLocationIcon.src = isTripRouter ? '/svg/trip/trip-origin-icon.svg' : '/svg/trip/origin-icon.svg';
    if (!mapInstance.current) {
      console.error('setRouteMarker called but mapInstance is null.');
      return;
    }

    const originMarker = new AdvancedMarkerElement({
      map: mapInstance.current,
      position: fromLatLng,
      title: 'From Address',
      content: originLocationIcon,
    });

    // Create or update destination marker
    const destinationLocationIcon = document.createElement('img');
    destinationLocationIcon.src = '/svg/trip/destination-icon.svg';
    const destinationMarker = new AdvancedMarkerElement({
      map: mapInstance.current,
      position: toLatLng,
      title: 'To Address',
      content: destinationLocationIcon,
    });
    // Add custom markers to the marker array
    markersRef.current.push(originMarker, destinationMarker);
    // Configure DirectionsRenderer with suppressMarkers to prevent default markers
    const directionsService = new google.maps.DirectionsService();
    if (!directionsRendererRef.current) {
      directionsRendererRef.current = new google.maps.DirectionsRenderer({
        map: mapInstance.current,
        polylineOptions: {
          strokeColor: '#FFD700',
          strokeWeight: 6,
        },
        suppressMarkers: true, // Suppress default A and B markers
      });
    }

    // Request and render the route
    directionsService.route(
      {
        origin: fromLatLng,
        destination: toLatLng,
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === google.maps.DirectionsStatus.OK) {
          directionsRendererRef.current?.setDirections(result);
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

    // Adjust map bounds to fit markers
    const bounds = new google.maps.LatLngBounds();
    bounds.extend(fromLatLng);
    bounds.extend(toLatLng);
    mapInstance.current.fitBounds(bounds);
  };

  const AddCustomLocationMarker = async (Address: Address) => {
    if (!mapInstance.current) return;

    // Check if lat and lng are strings and convert them to floats
    const lat = typeof Address.lat === 'string' ? parseFloat(Address.lat) : Address.lat;
    const lng = typeof Address.lng === 'string' ? parseFloat(Address.lng) : Address.lng;

    // Ensure that lat and lng are valid numbers
    if (isNaN(lat) || isNaN(lng)) {
      console.error('Invalid latitude or longitude values:', { lat, lng });
      return;
    }

    const { AdvancedMarkerElement }: any = await google.maps.importLibrary('marker');
    const markerContent = document.createElement('div');

    markerContent.classList.add(
      'flex',
      'justify-center',
      'items-center',
      'border-opacity-25',
      'border-[12px]',
      'border-yellow-200',
      'rounded-full'
    );

    const innerContent = document.createElement('span');
    innerContent.classList.add('flex', 'justify-center', 'items-center', 'p-[5px]', 'bg-primary', 'rounded-full');

    const image = document.createElement('img');
    image.src = User.profileImageUrl || '/svg/user-location-icon.svg';
    image.alt = 'User Location';
    image.classList.add('w-[40px]', 'h-[40px]', 'object-cover', 'rounded-full');

    // Append image to inner content, and inner content to the outer container
    innerContent.appendChild(image);
    markerContent.appendChild(innerContent);

    const marker = new AdvancedMarkerElement({
      map: mapInstance.current,
      position: { lat, lng },
      title: 'You are here!',
      content: markerContent,
    });
    markersRef.current.push(marker);
  };
  // Trigger the user location marker after the map and user are loaded
  useEffect(() => {
    if (googleMapsService && User && !isLoading && !isError) {
      setUserLocationMarker();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [User]);

  const setUserLocationMarker = async () => {
    if (!mapInstance.current || !googleMapsService || !User) return;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const currentLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        mapInstance.current?.setCenter(currentLocation);

        const { AdvancedMarkerElement }: any = await google.maps.importLibrary('marker');

        // clearMarkers();
        // Using template literals to create the HTML structure
        // Create a container element for the marker content
        const markerContent = document.createElement('div');

        markerContent.classList.add(
          'flex',
          'justify-center',
          'items-center',
          'border-opacity-25',
          'border-[12px]',
          'border-yellow-200',
          'rounded-full'
        );

        const innerContent = document.createElement('span');
        innerContent.classList.add('flex', 'justify-center', 'items-center', 'p-[5px]', 'bg-primary', 'rounded-full');

        const image = document.createElement('img');
        image.src = User.profileImageUrl || '/svg/user-location-icon.svg';
        image.alt = 'User Location';
        image.classList.add('w-[40px]', 'h-[40px]', 'object-cover', 'rounded-full');

        // Append image to inner content, and inner content to the outer container
        innerContent.appendChild(image);
        markerContent.appendChild(innerContent);

        const userMarker = new AdvancedMarkerElement({
          map: mapInstance.current,
          position: currentLocation,
          title: 'You are here!',
          content: markerContent,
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
        changeCurrentLocation,
      }}
    >
      {children}
    </MapContext.Provider>
  );
};

export const useMap = () => useContext(MapContext);
