// contexts/LocationContext.tsx
'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { setItem, getItem } from '@/app/core/utils/storage.service';

type Location = {
  lat: number;
  lng: number;
} | null;

type PermissionState = 'granted' | 'denied' | 'prompt';

type LocationContextType = {
  location: Location;
  error: string | null;
  requestLocation: () => Promise<void>;
  permissionStatus: PermissionState | null;
};

const LocationContext = createContext<LocationContextType>({
  location: null,
  error: null,
  requestLocation: async () => {},
  permissionStatus: null,
});

export const LocationProvider = ({ children }: { children: React.ReactNode }) => {
  const [location, setLocation] = useState<Location>(null);
  const [error, setError] = useState<string | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<PermissionState | null>(null);

  useEffect(() => {
    initializeLocation();
    setupPermissionListener();
  }, []);

  const initializeLocation = () => {
    const savedLocation = getItem('userLocation');
    if (savedLocation) {
      setLocation(savedLocation);
    }
  };
  // contexts/LocationContext.tsx
  const setupPermissionListener = async () => {
    if (!navigator.permissions) {
      setPermissionStatus('prompt');
      return;
    }

    try {
      const status = await navigator.permissions.query({ name: 'geolocation' });
      const updateStatus = () => {
        setPermissionStatus(status.state);
        if (status.state === 'denied') {
          setError('Location permission denied. Please enable it in browser settings.');
        }
      };

      updateStatus();
      status.onchange = updateStatus;
    } catch (error) {
      setPermissionStatus('prompt');
      console.error('Permission API error:', error);
    }
  };

  const requestLocation = async () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    if (location) return;

    try {
      // eslint-disable-next-line no-undef
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        });
      });

      const newLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      };

      setLocation(newLocation);
      setItem('userLocation', newLocation);
      setError(null);
    } catch (err) {
      handleLocationError(err as GeolocationPositionError);
    }
  };

  const handleLocationError = (error: GeolocationPositionError) => {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        setError('Location permission denied. Please enable it in your browser settings.');
        break;
      case error.POSITION_UNAVAILABLE:
        setError('Location information is unavailable.');
        break;
      case error.TIMEOUT:
        setError('The request to get location timed out.');
        break;
      default:
        setError('An unknown error occurred while fetching location.');
    }
  };

  return (
    <LocationContext.Provider value={{ location, error, requestLocation, permissionStatus }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);
