// components/GeoLocationPicker.tsx
'use client';

import { useLocation } from '../providers/LocationContext';

const GeoLocationPicker = () => {
  const { location, error, requestLocation } = useLocation();

  return (
    <div className="p-4">
      <button onClick={requestLocation} className="mb-4 px-4 py-2 bg-blue-500 text-white rounded">
        Get My Location
      </button>

      {location ? (
        <div className="mt-2">
          <p>Latitude: {location.lat}</p>
          <p>Longitude: {location.lng}</p>
        </div>
      ) : (
        <p>No location selected yet.</p>
      )}

      {error && <p className="mt-2 text-red-500">Error: {error}</p>}
    </div>
  );
};
