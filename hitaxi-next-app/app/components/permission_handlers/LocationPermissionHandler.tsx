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
  const defaultLocation = { lat: 37.7749, lng: -122.4194 }; // Default to San Francisco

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
        return;
      }

      // Check current permissions
      if (navigator.permissions) {
        const permissionStatus = await navigator.permissions.query({
          name: 'geolocation',
        });
        handlePermissionStatus(permissionStatus);
        permissionStatus.onchange = () =>
          handlePermissionStatus(permissionStatus);
      } else {
        setModalOpen(true);
      }
    };

    const handlePermissionStatus = (permissionStatus: PermissionStatus) => {
      console.log('Handling permission status:', permissionStatus.state);
      if (permissionStatus.state === 'granted') {
        handleEnableLocation(); // Request location if granted
      } else if (permissionStatus.state === 'prompt') {
        setModalOpen(true); // Prompt user if undecided
      } else {
        setModalOpen(true); // Open modal if denied
        localStorage.setItem('locationPermission', 'denied'); // Remember denial
      }
    };

    const handleEnableLocation = () => {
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
        },
        (error) => {
          if (error.code === 1) {
            setBannerVisible(true); // Show banner if blocked
            localStorage.setItem('locationPermission', 'denied');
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
