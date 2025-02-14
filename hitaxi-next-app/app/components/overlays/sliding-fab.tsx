'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import useGetAddresses from '@/app/hooks/useGetAddresses';
import { Spinner } from '@nextui-org/react';
import { useMap } from '../providers/MapProvider.client';
import { useEffect, useState } from 'react';

type AddressObjType = {
  id: string;
  addressName: string;
  addressDetail: string;
  placeId: string;
  lat: string;
  lng: string;
};

export default function SlidingFab() {
  const { setCurrentLocation, selectedLocation, changeCurrentLocation } =
    useMap();
  const { Addresses, isLoading } = useGetAddresses();
  const [isClicked, setIsClicked] = useState(false); // Tracks if a location button was clicked

  const setLocation = (location: { lat: number; lng: number; id: string }) => {
    setCurrentLocation(location);
    setIsClicked(true); // Set the flag when a location button is clicked
  };

  useEffect(() => {
    // Check if the selected location is the same as the clicked location
    if (
      isClicked &&
      selectedLocation &&
      selectedLocation.lat &&
      selectedLocation.lng
    ) {
      // Compare lat and lng of selected location and the clicked location
      Addresses?.data.forEach((item: AddressObjType) => {
        const clickedLocation = {
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lng),
          id: item.id,
        };
        if (
          selectedLocation.lat === clickedLocation.lat &&
          selectedLocation.lng === clickedLocation.lng
        ) {
          // If location matches, call changeCurrentLocation
          changeCurrentLocation();
        }
      });
      setIsClicked(false); // Reset the flag after handling the click
    }
  }, [selectedLocation, Addresses, changeCurrentLocation, isClicked]);

  return (
    <>
      {isLoading ? (
        <Spinner className="m-auto" />
      ) : Addresses?.data.message ? (
        <h1 className="text-[18px] m-auto">{Addresses?.data.message}</h1>
      ) : (
        <div className="items-start  ">
          {/* Scrollable Container */}
          <div className="flex overflow-x-auto space-x-2 max-w-[100vw] whitespace-nowrap">
            {/* Button 1 */}
            {Addresses &&
              Addresses.data.map((item: AddressObjType, index: number) => (
                <button
                  key={index}
                  onClick={() =>
                    setLocation({
                      lat: parseFloat(item.lat),
                      lng: parseFloat(item.lng),
                      id: item.id,
                    })
                  }
                  className="border flex items-center bg-transparent bg-white dark:bg-transparent backdrop-blur-[30px] bg-opacity-20 z-100 transition-all duration-300 border-yellow-500 text-yellow-500 rounded-full shadow-lg px-3 py-2 flex-shrink-0"
                >
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="text-yellow-500"
                  />
                  <span className="text-xs px-1">{item.addressName}</span>
                </button>
              ))}
          </div>
        </div>
      )}
    </>
  );
}
