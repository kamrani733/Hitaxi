import { useRef, useState } from 'react';

const useSetRoute = (googleMapsService: any, mapInstance: React.MutableRefObject<google.maps.Map | null>) => {
  const directionsRendererRef = useRef<google.maps.DirectionsRenderer | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const [durationInMinutes, setDurationInMinutes] = useState<number | null>(null);

  const clearMarkers = () => {
    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current = [];
  };

  const clearDirections = () => {
    if (directionsRendererRef.current) {
      directionsRendererRef.current.setMap(null);
      directionsRendererRef.current = null;
    }
  };

  const setRouteMarker = async (
    fromAddress: { lat: number; lng: number },
    toAddress: { lat: number; lng: number },
    isTripRouter: boolean = false
  ) => {
    if (!mapInstance.current || !googleMapsService) return;

    // Remove previous markers and directions
    clearMarkers();
    clearDirections();

    const google = await googleMapsService.loadGoogleMaps();
    if (!google) return;

    const fromLatLng = new google.maps.LatLng(fromAddress.lat, fromAddress.lng);
    const toLatLng = new google.maps.LatLng(toAddress.lat, toAddress.lng);
    const { AdvancedMarkerElement }: any = await google.maps.importLibrary('marker');

    // Create origin marker
    const originLocationIcon = document.createElement('img');
    originLocationIcon.src = isTripRouter ? '/svg/trip/trip-origin-icon.svg' : '/svg/trip/origin-icon.svg';
    const originMarker = new AdvancedMarkerElement({
      map: mapInstance.current,
      position: fromLatLng,
      title: 'From Address',
      content: originLocationIcon,
    });

    // Create destination marker
    const destinationLocationIcon = document.createElement('img');
    destinationLocationIcon.src = '/svg/trip/destination-icon.svg';
    const destinationMarker = new AdvancedMarkerElement({
      map: mapInstance.current,
      position: toLatLng,
      title: 'To Address',
      content: destinationLocationIcon,
    });

    // Add markers to the marker array
    markersRef.current.push(originMarker, destinationMarker);

    // Initialize DirectionsRenderer if not already initialized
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
    const directionsService = new google.maps.DirectionsService();
    directionsService.route(
      {
        origin: fromLatLng,
        destination: toLatLng,
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (result: google.maps.DirectionsResult | null, status: string) => {
        if (status === google.maps.DirectionsStatus.OK && result) {
          directionsRendererRef.current?.setDirections(result);
          const route = result.routes[0];
          if (route && route.legs[0]) {
            const distanceInMeters = route.legs[0].distance?.value;
            const durationInSeconds = route.legs[0].duration?.value;

            if (distanceInMeters) {
              console.log('Distance in km:', distanceInMeters / 1000);
            }

            if (durationInSeconds) {
              const durationInMinutes = Math.round(durationInSeconds / 60); // Convert to minutes
              setDurationInMinutes(durationInMinutes); // Update state with duration
              console.log('Duration in minutes:', durationInMinutes);
            }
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

  return { setRouteMarker, clearMarkers, clearDirections, durationInMinutes };
};

export default useSetRoute;
