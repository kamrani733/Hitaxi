'use client';
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
} from 'react';
import GoogleMapsService from '@/app/services/GoogleMapsService';

const MapContext = createContext<any>(null);

export const MapProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [googleMapsService, setGoogleMapsService] =
    useState<GoogleMapsService | null>(null);
  const mapInstance = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const [duration, setDuration] = useState(0);
  const [distanceInKm, setdistanceInKm] = useState(0);

  const setRouteMarker = async (
    fromAddress: { lat: number; lng: number },
    toAddress: { lat: number; lng: number }
  ) => {
    if (mapInstance.current) {
      // Remove existing markers
      markersRef.current.forEach((marker) => marker.setMap(null));
      markersRef.current = [];

      const fromLatLng = new google.maps.LatLng(
        fromAddress.lat,
        fromAddress.lng
      );
      const toLatLng = new google.maps.LatLng(toAddress.lat, toAddress.lng);

      const directionsService = new google.maps.DirectionsService();
      const directionsRenderer = new google.maps.DirectionsRenderer({
        suppressMarkers: true, // Prevent default markers from being added
        polylineOptions: {
          strokeColor: '#FEBB1B', // Yellow color for the route
          strokeOpacity: 1.0,
          strokeWeight: 4,
        },
      });

      directionsRenderer.setMap(mapInstance.current);
      directionsService.route(
        {
          origin: fromLatLng,
          destination: toLatLng,
          travelMode: google.maps.TravelMode.DRIVING, // Set to DRIVING for taxi route
        },
        (result, status) => {
          if (status === google.maps.DirectionsStatus.OK) {
            directionsRenderer.setDirections(result);
            const route = result.routes[0];
            if (route && route.legs[0]) {
              const distanceInMeters = route.legs[0].distance.value; // Distance in meters
              setdistanceInKm(distanceInMeters / 1000); // Convert to kilometers
              // Get the estimated duration in seconds
              const durationInSeconds = route.legs[0].duration.value;
              const durationInMinutes = Math.round(durationInSeconds / 60); // Convert to minutes
              setDuration(durationInMinutes);
            } else {
              console.error('No valid route found.');
            }
          } else {
            console.error('Directions request failed due to ' + status);
          }
        }
      );

      const { AdvancedMarkerElement } = (await google.maps.importLibrary(
        'marker'
      )) as any;

      const originLocationIcon = document.createElement('img');
      originLocationIcon.src = '/svg/origin-icon.svg';
      const originMarker = new AdvancedMarkerElement({
        map: mapInstance.current,
        position: fromLatLng,
        title: 'From Address',
        content: originLocationIcon,
      });

      const destinationLocationIcon = document.createElement('img');
      destinationLocationIcon.src = '/svg/destination-icon.svg';
      const destinationMarker = new AdvancedMarkerElement({
        map: mapInstance.current,
        position: toLatLng,
        title: 'To Address',
        content: destinationLocationIcon,
      });

      markersRef.current.push(originMarker, destinationMarker);

      // Fit map bounds to the markers
      const bounds = new google.maps.LatLngBounds();
      bounds.extend(fromLatLng);
      bounds.extend(toLatLng);
      mapInstance.current.fitBounds(bounds);
    }
  };

  // Function to set user location marker
  const setUserLocationMarker = async () => {
    if (!mapInstance.current) return;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const currentLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };

          mapInstance.current.setCenter(currentLocation);

          const { AdvancedMarkerElement } = (await google.maps.importLibrary(
            'marker'
          )) as any;

          const UserLocationIcon = document.createElement('img');
          UserLocationIcon.src = '/svg/user-location-icon.svg';

          // Create a new marker and save it in the ref
          const userMarker = new AdvancedMarkerElement({
            map: mapInstance.current,
            position: currentLocation,
            title: 'You are here!',
            content: UserLocationIcon,
          });
          markersRef.current.push(userMarker);
        },
        (error) => {
          console.error('Error getting location:', error);
          mapInstance.current.setCenter({ lat: 40.674, lng: -73.945 });
        }
      );
    } else {
      console.error('Geolocation API not supported');
      mapInstance.current.setCenter({ lat: 40.674, lng: -73.945 });
    }
  };

  const clearMarkers = () => {
    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current = [];
  };

  useEffect(() => {
    const service = GoogleMapsService.getInstance();
    service.loadGoogleMaps().then(() => setGoogleMapsService(service));
  }, []);

  return (
    <MapContext.Provider
      value={{
        googleMapsService,
        setRouteMarker,
        mapInstance,
        setUserLocationMarker,
        clearMarkers,
      }}
    >
      {children}
    </MapContext.Provider>
  );
};

export const useMap = () => useContext(MapContext);
