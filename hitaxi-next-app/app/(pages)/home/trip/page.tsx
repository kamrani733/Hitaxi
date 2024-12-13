'use client';

import React, { useEffect, useState } from 'react';
import { useMap } from '@/app/hooks/MapProvider.client';
import { isEqual } from 'lodash';
import TripMap from '@/app/components/maps/trip-map';
type Address = {
  name: string;
  description: string;
  lat: string;
  lng: string;
  id: string;
};

export default function Trip() {
  const { googleMapsService, setRouteMarker, clearMarkers } = useMap(); // Access the GoogleMapsService from context
  const [isEditing, setIsEditing] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const handleEditClick = (address: Address) => {
    setEditingAddress(address);
    setIsEditing(true);
  };

  const handleComplete = async (
    updatedAddress: Address,
    type: 'from' | 'to'
  ) => {
    // Ensure address updates are complete before calling `onRendeRoute`
    setIsEditing(false); // Close editing state
    // onRendeRoute(newFromAddress, newToAddress);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <form
        className="max-w-screen-sm rounded-t-3xl gap-1 w-full bottom-[4.5rem] fixed flex flex-col justify-center rounded-md dark:bg-dark2 bg-light2 px-4 z-100"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <div className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer" />
      </form>
      <TripMap />
    </div>
  );
}
