import { useMap } from '@/app/components/providers/MapProvider.client';
import { select } from '@nextui-org/theme';
import { useAmp } from 'next/amp';
import React, { useEffect } from 'react';

interface LocationPermissionHandlerProps {
  setLocation: (location: { lat: number; lng: number }) => void;
  setModalOpen: (isOpen: boolean) => void;
  setBannerVisible: (isVisible: boolean) => void;
}

const LocationPermissionHandler: React.FC<LocationPermissionHandlerProps> = ({
  setLocation,
  setModalOpen,
  setBannerVisible,
}) => {
  const { setCurrentLocation, selectedLocation } = useMap();
  useEffect(() => {
    const checkLocationPermission = async () => {
      // Check current permissions (if supported)
      if (navigator.permissions) {
        try {
          const permissionStatus = await navigator.permissions.query({
            name: 'geolocation',
          });
          handlePermissionStatus(permissionStatus);

          // Listen for permission state changes
          permissionStatus.onchange = () =>
            handlePermissionStatus(permissionStatus);
        } catch (error) {
          console.error('Error querying permissions:', error);
          fallbackToModal();
        }
      } else {
        console.log('Permissions API not supported. Falling back to modal.');
        fallbackToModal();
      }
    };

    const handlePermissionStatus = (permissionStatus: PermissionStatus) => {
      console.log('Handling permission status:', permissionStatus.state);
      if (permissionStatus.state === 'granted') {
        requestLocation();
      } else if (permissionStatus.state === 'prompt') {
        setModalOpen(true);
      } else if (permissionStatus.state === 'denied') {
        fallbackToModal();
      }
    };

    const requestLocation = () => {
      console.log('Requesting current location...');
      if (!selectedLocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const location = {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            };
            setCurrentLocation(location);
            setLocation(location);
            setModalOpen(false);
            setBannerVisible(false);
            console.log('Location successfully retrieved:', location);
          },
          (error) => {
            console.error('Geolocation error:', error);
            handleGeolocationError(error);
          },
          { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
        );
      }
    };

    const handleGeolocationError = (error: GeolocationPositionError) => {
      if (error.code === error.PERMISSION_DENIED) {
        setBannerVisible(true);
      }
      setModalOpen(true);
    };

    const fallbackToModal = () => {
      setModalOpen(true);
      setBannerVisible(true);
    };

    checkLocationPermission();

    return () => {
      if (navigator.permissions) {
        navigator.permissions
          .query({ name: 'geolocation' })
          .then((permissionStatus) => {
            permissionStatus.onchange = null;
          })
          .catch(() => {
            // Handle error gracefully if cleanup fails
          });
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setLocation, setModalOpen, setBannerVisible]);

  return null;
};

export default LocationPermissionHandler;
