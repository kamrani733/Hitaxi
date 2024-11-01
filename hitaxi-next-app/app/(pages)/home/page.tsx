'use client';
import React, { useState } from 'react';
import FloatingHeader from '@/app/components/overlays/FloatingHeader';
import LocationFab from '@/app/components/overlays/LocationFab';
import SlidingFab from '@/app/components/overlays/SlidingFab';
import SideNav from '@/app/components/navbars/SideNav';
import GoogleMap from '@/app/components/maps/GoogleMap';
import EnableLocationModal from '@/app/components/modals/enablelocation';

export default function Home() {
  const [isModalOpen, setModalOpen] = useState(true);
  const [location, setLocation] = useState(null);
  const defaultLocation = { lat: 37.7749, lng: -122.4194 }; // Example default location (San Francisco)

  const handleEnableLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setModalOpen(false);
      },
      (error) => {
        console.error('Error getting location: ', error);
      }
    );
  };

  const handleNotNow = () => {
    setLocation(defaultLocation);
    setModalOpen(false);
  };

  return (
    <>
      <EnableLocationModal
        isOpen={isModalOpen}
        onEnableLocation={handleEnableLocation}
        onNotNow={handleNotNow}
      />
      <GoogleMap location={location} />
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
