'use client';

import React from 'react';
import TripMap from '@/app/components/maps/trip-map';
import YourMoodModal from '@/app/components/modals/your-mood-modal';
type Address = {
  name: string;
  description: string;
  lat: string;
  lng: string;
  id: string;
};

export default function Trip() {
  return (
    <div className="flex items-center justify-center">
      <TripMap />
      <YourMoodModal />
    </div>
  );
}
