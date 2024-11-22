'use client';

import React, { useEffect, useState } from 'react';
import { DestinationIcon, EditIcon, OriginIcon } from '../svgs';
import CustomLocation from '../maps/CustomLocation';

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
  distanceInKm: number;
  toggleAddressInput: () => void;
  onRendeRoute: (fromAddress: Address, toAddress: Address) => void; // Callback to pass updated address
};

export default function RouteModal({
  onSubmit,
  initialFromAddress,
  initialToAddress,
  distanceInKm,
  toggleAddressInput,
  onRendeRoute,
}: RouteModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [fromAddress, setFromAddress] = useState(initialFromAddress);
  const [toAddress, setToAddress] = useState(initialToAddress);

  useEffect(() => {
    setFromAddress(initialFromAddress);
    setToAddress(initialToAddress);
  }, [initialFromAddress, initialToAddress]);

  const handleEditClick = (address: Address) => {
    setEditingAddress(address);
    setIsEditing(true);
  };

  const handleComplete = (updatedAddress: Address) => {
    // Update address and stop editing
    if (editingAddress && editingAddress.id === fromAddress.id) {
      setFromAddress(updatedAddress);
    } else if (editingAddress && editingAddress.id === toAddress.id) {
      setToAddress(updatedAddress);
    }
    onRendeRoute(fromAddress, toAddress);
    setIsEditing(false);
  };

  // Check if fromAddress name is non-empty before rendering the form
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
        {/* Input forms */}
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
      {/* Render CustomLocation only if editingAddress is not null */}
      {isEditing && editingAddress && (
        <CustomLocation address={editingAddress} onComplete={handleComplete} />
      )}
    </div>
  );
}
