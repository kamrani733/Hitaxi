'use client';
import { useState } from 'react';
import NoData from '@/app/components/status/no-date';
import TripCard from '@/app/components/trips/trip-card';
import bookingData from '@/public/mock_data/booking.json';
import BookingNav from '@/app/components/navbars/booking-nav';

export default function Booking() {
  const [selectedStatus, setSelectedStatus] = useState<string>('Active Now');

  const handleStatusChange = (status: string) => {
    setSelectedStatus(status);
  };

  const filteredTrips =
    selectedStatus === 'Active Now'
      ? bookingData.filter((trip) => trip.status.toLowerCase() === 'active')
      : bookingData.filter(
          (trip) => trip.status.toLowerCase() === selectedStatus.toLowerCase()
        );

  return (
    <div className="dark:bg-dark1 bg-white h-screen flex flex-col">
      {/* BookingNav to select status */}
      <BookingNav
        selectedStatus={selectedStatus}
        onStatusChange={handleStatusChange}
      />

      {/* Scrollable list */}
      <div className="w-full h-[calc(100vh-10rem)] overflow-y-auto mb-20 mt-28">
        {filteredTrips.length === 0 ? (
          <NoData />
        ) : (
          <ul className="flex flex-col gap-y-4 px-2 py-3 w-full">
            {filteredTrips.map((trip) => (
              <TripCard key={trip.trip_id} trip={trip} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
