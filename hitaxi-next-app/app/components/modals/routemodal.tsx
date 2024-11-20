'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/app/lib/store';
import { addAddress } from '@/app/lib/features/AddressSlice';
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
  fromAddress: Address;
  toAddress: Address;
  distanceInKm: number;
  toggleAddressInput: () => void;
};

export default function RouteModal({
  onSubmit,
  fromAddress,
  toAddress,
  distanceInKm,
  toggleAddressInput,
}: RouteModalProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit && onSubmit();
  };
  const [isEditing, setIsEditing] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const handleEditClick = (address: Address) => {
    setEditingAddress(address);
    setIsEditing(true);
    console.log('lj');
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {' '}
      <form
        className="max-w-screen-sm rounded-t-3xl gap-1 w-full bottom-[4.5rem] fixed flex flex-col justify-center rounded-md dark:bg-dark2 bg-light2 px-4 z-100"
        onSubmit={handleSubmit}
      >
        <div
          className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer"
          onClick={toggleAddressInput}
        />{' '}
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

          <div className="flex flex-col w-full gap-4 ml-4 text-sm mt-[-0.3rem]">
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
              </button>{' '}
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
              </button>{' '}
            </div>
          </div>
        </div>
        {/* Submit Button */}
        <button
          type="submit"
          className="bg-primary rounded-full font-bold p-4 w-full dark:text-dark1"
        >
          Countinue to Order
        </button>
      </form>
      {isEditing && <CustomLocation address={editingAddress} />}
    </div>
  );
}
