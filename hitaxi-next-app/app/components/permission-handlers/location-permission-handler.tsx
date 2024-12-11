import { removeItem } from '@/app/core/services/common/storage.service';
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
  useEffect(() => {
    const checkLocationPermission = async () => {
      const storedPermission = localStorage.getItem('locationPermission');
      const storedLocation = localStorage.getItem('lastLocation');

      // Use stored data if available
      if (storedPermission === 'granted' && storedLocation) {
        const location = JSON.parse(storedLocation);
        setLocation(location);
        setModalOpen(false);
        setBannerVisible(false);
        console.log('Using stored location: Permission granted');
        return;
      } else if (storedPermission != 'granted' && storedLocation) {
        removeItem(storedLocation);
      }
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
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setLocation(location);
          setModalOpen(false);
          setBannerVisible(false);

          // Persist permission and location
          localStorage.setItem('locationPermission', 'granted');
          localStorage.setItem('lastLocation', JSON.stringify(location));
          console.log('Location successfully retrieved:', location);
        },
        (error) => {
          console.error('Geolocation error:', error);
          if (error.code === 1) {
            // Permission denied
            setBannerVisible(true);
            localStorage.setItem('locationPermission', 'denied');
          }
          setModalOpen(true); // Open modal for other errors
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    };

    const fallbackToModal = () => {
      console.log('Fallback: Opening modal.');
      setModalOpen(true);
      setBannerVisible(true);
      localStorage.setItem('locationPermission', 'denied');
    };

    checkLocationPermission();

    // Cleanup function for permission state changes
    return () => {
      if (navigator.permissions) {
        navigator.permissions
          .query({ name: 'geolocation' })
          .then((permissionStatus) => {
            permissionStatus.onchange = null;
          });
      }
    };
  }, [setLocation, setModalOpen, setBannerVisible]);

  return null; // No UI to render
};

export default LocationPermissionHandler;
