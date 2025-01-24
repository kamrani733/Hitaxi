import React from 'react';
import TripConnectionScripts from '@/app/components/searching-driver/TripConnectionScripts';
import TripMap from '@/app/components/maps/trip-map';
import YourMoodModal from '@/app/components/modals/your-mood-modal';

export default function page() {
  return (
    <div className="flex items-center justify-center">
      <TripMap />
    </div>
  );
}
