// LocationPermissionHandler.tsx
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
  const defaultLocation = { lat: 37.7749, lng: -122.4194 }; // Example default location (San Francisco)

  useEffect(() => {
    const checkLocationPermission = async () => {
      if (navigator.permissions) {
        const permissionStatus = await navigator.permissions.query({
          name: 'geolocation',
        });
        handlePermissionStatus(permissionStatus);
        permissionStatus.onchange = () =>
          handlePermissionStatus(permissionStatus);
      } else {
        console.log('Permissions API not supported; assuming denied');
        setModalOpen(true);
      }
    };

    const handlePermissionStatus = (permissionStatus: PermissionStatus) => {
      console.log('Handling permission status:', permissionStatus.state);
      if (permissionStatus.state === 'granted') {
        handleEnableLocation(); // Request location if granted
      } else {
        setModalOpen(true); // Open modal for denied or prompt state
      }
    };

    const handleEnableLocation = () => {
      console.log('Enable Location button clicked'); // Debugging log
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log('Location obtained:', position.coords);
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setModalOpen(false); // Close modal after getting location
          setBannerVisible(false); // Hide banner on successful location retrieval
        },
        (error) => {
          console.error('Error getting GPS location:', error);
          if (error.code === 1) {
            setBannerVisible(true); // Show banner if blocked
          }
          setModalOpen(true); // Reopen modal on permission denial or other errors
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    };

    checkLocationPermission();
  }, [setLocation, setModalOpen, setBannerVisible]);

  return null; // No UI to render
};

export default LocationPermissionHandler;
