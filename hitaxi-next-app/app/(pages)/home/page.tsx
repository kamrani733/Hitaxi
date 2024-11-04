'use client';
import React, { useState, useEffect } from 'react';
import FloatingHeader from '@/app/components/overlays/FloatingHeader';
import LocationFab from '@/app/components/overlays/LocationFab';
import SlidingFab from '@/app/components/overlays/SlidingFab';
import SideNav from '@/app/components/navbars/SideNav';
import GoogleMap from '@/app/components/maps/GoogleMap';
import EnableLocationModal from '@/app/components/modals/enablelocation';

export default function Home() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [location, setLocation] = useState(null);
  const defaultLocation = { lat: 37.7749, lng: -122.4194 }; // Example default location (San Francisco)

  useEffect(() => {
    const checkLocationPermission = async () => {
      if (navigator.permissions) {
        const permissionStatus = await navigator.permissions.query({
          name: 'geolocation',
        });
        console.log('Initial permission status:', permissionStatus.state);
        handlePermissionStatus(permissionStatus);

        // Listen for permission changes
        permissionStatus.onchange = () => {
          console.log('Permission status changed:', permissionStatus.state);
          handlePermissionStatus(permissionStatus);
        };
      } else {
        console.log('Permissions API not supported; assuming denied');
        setModalOpen(true);
      }
    };

    const handlePermissionStatus = (permissionStatus) => {
      console.log('Handling permission status:', permissionStatus.state);
      if (permissionStatus.state === 'granted') {
        handleEnableLocation(); // Request location if granted
      } else if (permissionStatus.state === 'prompt') {
        console.log('Location access prompted');
        setModalOpen(true);
      } else {
        console.log('Location access denied; using default location');
        setLocation(defaultLocation); // Use default location
      }
    };

    checkLocationPermission();
  }, []);

  const handleEnableLocation = () => {
    console.log('Requesting current position...');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log('Location obtained:', position.coords);
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setModalOpen(false); // Close modal after getting location
      },
      (error) => {
        console.error('Error getting GPS location:', error);
        console.log('Using default location due to error');
        setLocation(defaultLocation); // Use default location on error
        setModalOpen(false); // Close modal on error
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );
  };

  const handleNotNow = () => {
    console.log('User chose not to enable location; using default location');
    setLocation(defaultLocation);
    setModalOpen(false); // Close modal
  };

  console.log('Modal Open State:', isModalOpen); // Log modal open state

  return (
    <>
      {isModalOpen && (
        <EnableLocationModal
          isOpen={isModalOpen}
          onEnableLocation={handleEnableLocation} // Call to request location access
          onNotNow={handleNotNow}
        />
      )}
      <GoogleMap location={location || defaultLocation} />{' '}
      {/* Use default location if location is null */}
      <div className="h-screen flex flex-col items-center w-full max-w-screen-sm">
        <FloatingHeader />
        <div className="fixed bottom-36 flex-col flex justify-between w-full max-w-screen-sm px-4">
          <div className="self-end">
            <LocationFab />
          </div>
          <div className="self-start">
            <SlidingFab />
          </div>
        </div>
      </div>
      <SideNav showLocationInput={true} showToggle={true} />
    </>
  );
}
