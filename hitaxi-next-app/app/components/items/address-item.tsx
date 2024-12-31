'use client';

import { useRouter } from 'next/navigation';
import { ClockIcon, LocationIcon } from '../svgs';
import { IconWithBorder } from '../svgs/Icons';
import React, { useState } from 'react';
import { useMap } from '@/app/components/providers/MapProvider.client';

type Props = {
  id: string; // Add id as a prop
  name: string;
  distance: number;
  description: string;
  finishedSearch: boolean;
  lat: number;
  lng: number;
  onClick: (
    name: string,
    description: string,
    id: string,
    distance: number,
    lat: number,
    lng: number
  ) => void; // Corrected onClick signature
};

export default function AddressItem({
  id,
  name,
  distance,
  description,
  finishedSearch,
  lat,
  lng,
  onClick, // Accept the onClick function as a prop
}: Props): JSX.Element {
  const router = useRouter();

  // Function to handle click event and navigate to another page with the id
  const handleNavigate = () => {
    const currentPath = window.location.pathname;
    if (currentPath === '/home') {
      onClick(name, description, id, distance, lat, lng);
      // If current path is '/home', store the clicked address in variables
    } else if (currentPath == '/home/search') {
      // If current path is '/home/address/', perform the usual navigation
      router.push(`/home/address/${id}`);
    }
  };

  return (
    <div
      className="flex w-full items-center justify-between py-2 cursor-pointer"
      onClick={handleNavigate}
    >
      <div className="flex items-center space-x-4">
        {finishedSearch ? (
          <IconWithBorder
            icon={<LocationIcon className="text-dark1 w-3 h-3" />}
          />
        ) : (
          <ClockIcon className="text-dark6 w-5 h-5" />
        )}
        <div className="flex flex-col items-start">
          <p className="text-mds dark:text-light1">{name}</p>
          <p className="text-smx dark:text-dark7">{description}</p>
        </div>
      </div>
      <p className="text-sml dark:text-light1">{distance} km</p>
    </div>
  );
}
