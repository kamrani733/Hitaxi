// Home.tsx
'use client';
import React, { useState, useRef } from 'react';
import FloatingHeader from '@/app/components/overlays/FloatingHeader';
import LocationFab from '@/app/components/overlays/LocationFab';
import SlidingFab from '@/app/components/overlays/SlidingFab';
import SideNav from '@/app/components/navbars/SideNav';
import GoogleMap from '@/app/components/maps/GoogleMap';
import EnableLocationModal from '@/app/components/modals/enablelocation';
import LocationPermissionHandler from '@/app/components/permission_handlers/LocationPermissionHandler';
import LocationErrorBanner from '@/app/components/permission_handlers/LocationErrorBanner';
import { tree } from 'next/dist/build/templates/app-page';

const Home: React.FC = () => {
  const [isModalOpen, setModalOpen] = useState<boolean>(false);
  const [recenterView, setRecenterView] = useState<boolean>(false); // Set initial zoom level here

  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [isBannerVisible, setBannerVisible] = useState<boolean>(false);

  const handleNotNow = () => {
    console.log('User chose not to enable location; using default location');
    setLocation({ lat: 37.7749, lng: -122.4194 }); // Default location
    setModalOpen(false); // Close modal
  };

  // Function to zoom to the current location
  // Function to recenter the map on the current location
  // Home.tsx
  const handleLocationClick = () => {
    if (location) {
      // Update the location and zoom level when the FAB is clicked
      setLocation(location); // Trigger re-centering
      setRecenterView(!recenterView); // Reset or set your desired zoom level here
    } else {
      const defaultLocation = { lat: 400.7749, lng: -122.4194 }; // Set to default if location is null
      setLocation(defaultLocation);
      setRecenterView(true); // Reset or set your desired zoom level here
    }
  };

  return (
    <>
      <LocationPermissionHandler
        setLocation={setLocation}
        setModalOpen={setModalOpen}
        setBannerVisible={setBannerVisible}
      />
      <LocationErrorBanner
        isBannerVisible={isBannerVisible}
        setBannerVisible={setBannerVisible}
      />
      {isModalOpen && (
        <EnableLocationModal
          isOpen={isModalOpen}
          onEnableLocation={() => handleNotNow()} // Call to request location access
          onNotNow={handleNotNow}
        />
      )}
      <GoogleMap
        recenterView={recenterView} // Pass the zoom level state
        location={location || { lat: 37.7749, lng: -122.4194 }} // Use default location if location is null
      />
      <div className="h-screen flex flex-col items-center w-full max-w-screen-sm">
        <FloatingHeader />
        <div className="fixed bottom-36 flex-col flex justify-between w-full max-w-screen-sm px-4">
          <div className="self-end">
            <LocationFab onLocationClick={handleLocationClick} />{' '}
            {/* Pass the click handler */}
          </div>
          <div className="self-start">
            <SlidingFab />
          </div>
        </div>
      </div>
      <SideNav showLocationInput={true} showToggle={true} />
    </>
  );
};

export default Home;
