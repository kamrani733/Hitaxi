'use client';

import React, { useState } from 'react';

const GeoLocationPicker = () => {
  const [location, setLocation] = useState<{
    latitude: number | null;
    longitude: number | null;
  }>({
    latitude: null,
    longitude: null,
  });
  const [error, setError] = useState<string | null>(null);

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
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
          <p>
            <strong>Latitude:</strong> {location.latitude}
          </p>
          <p>
            <strong>Longitude:</strong> {location.longitude}
          </p>
        </div>
      ) : (
        <p>No location selected yet.</p>
      )}

      {error && (
        <p className="mt-2 text-red-500">
          <strong>Error:</strong> {error}
        </p>
      )}
    </div>
  );
};

export default GeoLocationPicker;
