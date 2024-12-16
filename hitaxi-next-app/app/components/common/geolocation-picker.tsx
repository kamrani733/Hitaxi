'use client';

import { setItem } from '@/app/core/utils/storage.service';
import React, { useState, useEffect } from 'react';

const GeoLocationPicker = () => {
  const [location, setLocation] = useState<{
    latitude: number | null;
    longitude: number | null;
  }>({
    latitude: null,
    longitude: null,
  });
  const [error, setError] = useState<string | null>(null);

  // Check localStorage on component mount to autofill location
  useEffect(() => {
    const savedLocation = localStorage.getItem('userLocation');
    if (savedLocation) {
      const parsedLocation = JSON.parse(savedLocation);
      setLocation(parsedLocation);
    }
  }, []);

  // Function to get geolocation
  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          setLocation(newLocation);

          // Save location to localStorage
          setItem('userLocation', newLocation);
          setError(null);
        },
        (err) => {
          setError(
            'Failed to fetch location. Please enable location services.'
          );
          console.error('Error fetching location:', err);
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
    }
  };

  return (
    <div className="p-4">
      <button
        onClick={getLocation}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Get My Location
      </button>

      {location.latitude && location.longitude ? (
        <div className="mt-2">
          <p>Latitude:{location.latitude}</p>
          <p>Longitude:{location.longitude}</p>
        </div>
      ) : (
        <p>No location selected yet.</p>
      )}

      {error && <p className="mt-2 text-red-500">Error:{error}</p>}
    </div>
  );
};

export default GeoLocationPicker;
