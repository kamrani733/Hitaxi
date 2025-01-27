import React from 'react';
import TripMap from '@/app/components/maps/trip-map';
import YourMoodModal from '@/app/components/trip-completed/your-review-modal';

export default function page() {
  return (
    <div className="flex items-center justify-center">
      <TripMap />
    </div>
  );
}
