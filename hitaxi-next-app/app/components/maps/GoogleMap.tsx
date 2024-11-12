import React, {
  useEffect,
  useRef,
  useCallback,
  useImperativeHandle,
  forwardRef,
  useState,
} from 'react';
import GoogleMapsService from '@/app/services/GoogleMapsService';
import RouteModal from '../modals/routemodal';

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

const GoogleMap = forwardRef<GoogleMapRef, GoogleMapProps>(
  ({ location, recenterView }, ref) => {
    const mapInstance = useRef<google.maps.Map | null>(null);
    const mapContainerRef = useRef<HTMLDivElement | null>(null);
    const markersRef = useRef<google.maps.Marker[]>([]);
    const [showRouteModal, setShowRouteModal] = useState(false);
    const [toAddress, setToAddress] = useState<any>(null);
    const [fromAddress, setFromAddress] = useState<any>(null);
    const [distanceInKm, setdistanceInKm] = useState(0);
    const [duration, setDuration] = useState(0);

    useImperativeHandle(ref, () => ({
      setMarkers: async (fromAddress, toAddress) => {
        if (mapInstance.current) {
          // Check if markersRef.current is an array before proceeding
          if (!Array.isArray(markersRef.current)) {
            markersRef.current = [];
          }
          // Remove existing markers if any
          if (Array.isArray(markersRef.current)) {
            markersRef.current.forEach((marker) => {
              if (marker.setMap) {
                marker.setMap(null);
              }
            });
            markersRef.current = [];
          } else {
            console.error(
              'markersRef.current is not an array:',
              markersRef.current
            );
          }

          if (fromAddress && toAddress) {
            const fromLatLng = new google.maps.LatLng(
              fromAddress.lat,
              fromAddress.lng
            );
            const toLatLng = new google.maps.LatLng(
              toAddress.lat,
              toAddress.lng
            );
            setToAddress(toAddress);
            setFromAddress(fromAddress);
            setShowRouteModal(true);

            // Create a polyline connecting both markers
            // Use DirectionsService to get the route

            // Create a polyline connecting both markers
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
                    const durationInMinutes = Math.round(
                      durationInSeconds / 60
                    ); // Convert to minutes
                    setDuration(durationInMinutes);
                  } else {
                    console.error('No valid route found.');
                  }
                } else {
                  console.error('Directions request failed due to ' + status);
                }
              }
            );

            // Add From and To markers to the map
            const { AdvancedMarkerElement } = (await google.maps.importLibrary(
              'marker'
            )) as any;

            const originLocationIcon = document.createElement('img');
            originLocationIcon.src = '/svg/origin-icon.svg';
            new AdvancedMarkerElement({
              map: mapInstance.current,
              position: fromLatLng,
              title: 'From Address',
              content: originLocationIcon,
            });

            const destinationLocationIcon = document.createElement('img');
            destinationLocationIcon.src = '/svg/destination-icon.svg';
            new AdvancedMarkerElement({
              map: mapInstance.current,
              position: toLatLng,
              title: 'To Address',
              content: destinationLocationIcon,
            });

            // Fit map bounds to the markers
            const bounds = new google.maps.LatLngBounds();
            bounds.extend(fromLatLng);
            bounds.extend(toLatLng);
            mapInstance.current.fitBounds(bounds);
          } else {
            console.error('Invalid coordinates for fromAddress or toAddress');
          }
        }
      },
    }));

    const initializeMap = useCallback(async () => {
      const google = await GoogleMapsService.getInstance().loadGoogleMaps();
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

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const currentLocation = {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            };
            map.setCenter(currentLocation);

            const { AdvancedMarkerElement } = (await google.maps.importLibrary(
              'marker'
            )) as any;
            const UserLocationIcon = document.createElement('img');
            UserLocationIcon.src = '/svg/user-location-icon.svg';

            // Create the marker and add it to markersRef.current
            const userMarker = new AdvancedMarkerElement({
              map,
              position: currentLocation,
              title: 'You are here!',
              content: UserLocationIcon,
            });
            markersRef.current.push(userMarker);
          },
          (error) => {
            console.error('Error getting location:', error);
            map.setCenter({ lat: 40.674, lng: -73.945 });
          }
        );
      } else {
        console.error('Geolocation API not supported');
        map.setCenter({ lat: 40.674, lng: -73.945 });
      }
    }, [location]);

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
  }
);

GoogleMap.displayName = 'GoogleMap';

export default GoogleMap;
