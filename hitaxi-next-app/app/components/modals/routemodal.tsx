'use client';

import React, { useEffect, useState } from 'react';
import { DestinationIcon, EditIcon, OriginIcon } from '../svgs';
import CustomLocation from '../maps/CustomLocation';
import { isEqual } from 'lodash';
import GoogleMapsService from '@/app/services/GoogleMapsService';

type Address = {
  name: string;
  description: string;
  lat: string;
  lng: string;
  id: string;
};

type RouteModalProps = {
  onSubmit?: () => void;
  initialFromAddress: Address;
  initialToAddress: Address;
  initDistanceInKm: number;
  toggleAddressInput: () => void;
};

export default function RouteModal({
  onSubmit,
  initialFromAddress,
  initialToAddress,
  initDistanceInKm,
  toggleAddressInput,
}: RouteModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [fromAddress, setFromAddress] = useState<Address>(initialFromAddress);
  const [toAddress, setToAddress] = useState<Address>(initialToAddress);
  const [distanceInKm, setdistanceInKm] = useState(initDistanceInKm);
  // UseEffect with deep comparison
  useEffect(() => {
    if (!isEqual(fromAddress, initialFromAddress)) {
      setFromAddress(initialFromAddress);
    }
    if (!isEqual(toAddress, initialToAddress)) {
      setToAddress(initialToAddress);
    }
    if (distanceInKm !== initDistanceInKm) {
      setdistanceInKm(initDistanceInKm);
    }
  }, [initialFromAddress, initialToAddress, initDistanceInKm]);

  const handleEditClick = (address: Address) => {
    setEditingAddress(address);
    setIsEditing(true);
  };

  const handleComplete = async (
    updatedAddress: Address,
    type: 'from' | 'to'
  ) => {
    let newFromAddress = fromAddress;
    let newToAddress = toAddress;

    if (type === 'from') {
      newFromAddress = updatedAddress;
      setFromAddress(updatedAddress);
    } else if (type === 'to') {
      newToAddress = updatedAddress;
      setToAddress(updatedAddress);
    }

    const distance = await GoogleMapsService.getInstance().calculateDistance(
      {
        lat: parseFloat(newFromAddress.lat),
        lng: parseFloat(newFromAddress.lng),
      },
      { lat: parseFloat(newToAddress.lat), lng: parseFloat(newToAddress.lng) }
    );
    if (distance) {
      const distanceKm = parseFloat(
        (parseFloat(distance.distance) / 1000).toFixed(2)
      );
      setdistanceInKm(distanceKm);

      // Ensure address updates are complete before calling `onRendeRoute`
      setIsEditing(false); // Close editing state
      // onRendeRoute(newFromAddress, newToAddress);
    }
  };

  if (!fromAddress.name || fromAddress.name === '') {
    return null; // Don't render the modal if the fromAddress name is empty
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <form
        className="max-w-screen-sm rounded-t-3xl gap-1 w-full bottom-[4.5rem] fixed flex flex-col justify-center rounded-md dark:bg-dark2 bg-light2 px-4 z-100"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit && onSubmit();
        }}
      >
        <div
          className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer"
          onClick={toggleAddressInput}
        />
        <div className="w-full p-2 pt-4 flex justify-between items-center">
          <p className="text-left">Distance</p>
          <p className="dark:text-dark7 pr-2">{distanceInKm} km</p>
        </div>
        <hr className="w-full my-2 h-[0.5px] bg-gray-800" />
        <div className="flex self-start justify-start items-start w-full pb-2">
          <div className="flex flex-col items-center gap-1">
            <OriginIcon />
            <span>
              <div
                className="text-[0.15rem] text-dark7"
                style={{ lineHeight: '0.4rem', margin: '0' }}
              >
                |
              </div>
              <div
                className="text-[0.25rem] text-dark7"
                style={{ lineHeight: '0.4rem', margin: '0' }}
              >
                |
              </div>
              <div
                className="text-[0.15rem] text-dark7"
                style={{ lineHeight: '0.4rem', margin: '0' }}
              >
                |
              </div>
            </span>
            <DestinationIcon />
          </div>
          <div className="flex flex-col w-full gap-4 ml-4 text-sm">
            <div className="flex items-center p-3 justify-between rounded-md w-full">
              <div className="flex flex-col">
                <h3 className="font-bold">{fromAddress.name}</h3>
                <p className="dark:text-dark7">{fromAddress.description}</p>
              </div>
              <button
                onClick={() => handleEditClick(fromAddress)}
                className="cursor-pointer"
              >
                <EditIcon />
              </button>
            </div>
            <div className="flex items-center p-3 justify-between rounded-md w-full">
              <div className="flex flex-col">
                <h3>{toAddress.name}</h3>
                <p className="dark:text-dark7">{toAddress.description}</p>
              </div>
              <button
                onClick={() => handleEditClick(toAddress)}
                className="cursor-pointer"
              >
                <EditIcon />
              </button>
            </div>
          </div>
        </div>
        <button
          type="submit"
          className="bg-primary rounded-full font-bold p-4 w-full dark:text-dark1"
        >
          Continue to Navigate
        </button>
      </form>
      {isEditing && editingAddress && (
        <CustomLocation
          address={editingAddress}
          onComplete={(updatedAddress: Address) =>
            handleComplete(
              updatedAddress,
              editingAddress.name === fromAddress.name ? 'from' : 'to'
            )
          }
        />
      )}
    </div>
  );
}
