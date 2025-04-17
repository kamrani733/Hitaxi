/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { useEffect, useState } from 'react';
import { DestinationIcon, EditIcon, OriginIcon } from '../svgs';
import CustomLocation from '../maps/custom-location';
import GoogleMapsService from '@/app/core/services/GoogleMapsService';
import { useMap } from '@/app/components/providers/MapProvider.client';
import { useRouter } from 'next/navigation';
import { Address } from '@/app/core/types/Address.type';
import { useTranslation } from 'react-i18next';

//Redux:
import { useDispatch } from 'react-redux';
import { SetDropoffAddress, SetPickupAddress, SetTripObj } from '@/app/lib/features/TripSlice';
import toast from 'react-hot-toast';
import { useCreateTripAddress } from '@/app/core/services/hooks/trip/useCreateTripAddress';
import { useCreateTrip } from '@/app/core/services/hooks/trip/useCreateTrip';

type RouteModalProps = {
  initialFromAddress: Address;
  initialToAddress: Address;
  initDistanceInKm: number;
  toggleAddressInput: () => void;
};

export default function RouteModal({
  initialFromAddress,
  initialToAddress,
  initDistanceInKm,
  toggleAddressInput,
}: RouteModalProps) {
  const { t } = useTranslation('home');
  const { googleMapsService, setRouteMarker, clearMarkers } = useMap(); // Access the GoogleMapsService from context
  const [isEditing, setIsEditing] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [fromAddress, setFromAddress] = useState<Address>(initialFromAddress);
  const [toAddress, setToAddress] = useState<Address>(initialToAddress);
  const [distanceInKm, setdistanceInKm] = useState(initDistanceInKm);

  //creating trip dependencies :
  const { mutate: CreateDropOff, data: DropOffData } = useCreateTripAddress();
  const { mutate: CreatePickUp, data: PickUpData } = useCreateTripAddress();
  const { mutate: CreateTrip, isPending: isCreatingTrip, data: TripData } = useCreateTrip();

  const router = useRouter();
  const dispatch = useDispatch();

  const handleEditClick = (address: Address) => {
    setEditingAddress(address);
    setIsEditing(true);
  };

  const handleSubmitRoute = () => {
    CreatePickUp({
      ...fromAddress,
      lat: fromAddress.lat.toString(),
      lng: fromAddress.lng.toString(),
    });
    CreateDropOff({
      ...toAddress,
      lat: toAddress.lat.toString(),
      lng: toAddress.lng.toString(),
    });
    console.log('fromAddress ...', fromAddress);
    toast.loading(t('Creating Trip ...'), { id: 'LoadingToast' });
  };

  useEffect(() => {
    if (DropOffData?.data.id && PickUpData?.data.id) {
      CreateTrip({
        Status: 0,
        PickupId: PickUpData?.data.id,
        DropOffId: DropOffData?.data.id,
        Distance: distanceInKm,
      });
    }
  }, [DropOffData?.data.id, PickUpData?.data.id]);

  useEffect(() => {
    if (TripData?.data) {
      dispatch(SetTripObj(TripData?.data));
      dispatch(
        SetPickupAddress({
          id: fromAddress.id,
          lat: parseFloat(fromAddress.lat),
          lng: parseFloat(fromAddress.lng),
          name: fromAddress.name,
          description: fromAddress.description,
        })
      );
      dispatch(
        SetDropoffAddress({
          id: toAddress.id,
          lat: parseFloat(toAddress.lat),
          lng: parseFloat(toAddress.lng),
          name: toAddress.name,
          description: toAddress.description,
        })
      );

      toast.dismiss('LoadingToast');
      router.push('/select-car');
    }
  }, [TripData]);

  const handleComplete = async (updatedAddress: Address, type: 'from' | 'to') => {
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
      const distanceKm = parseFloat((parseFloat(distance.distance) / 1000).toFixed(2));
      setdistanceInKm(distanceKm);

      // Ensure address updates are complete before calling `onRendeRoute`
      setIsEditing(false); // Close editing state
      // onRendeRoute(newFromAddress, newToAddress);
    }
    if (googleMapsService) {
      if (setRouteMarker) {
        clearMarkers();
        await setRouteMarker(newFromAddress, newToAddress); // Call setMarker if it's available
      } else {
        console.error('setMarker function is not available');
      }
    } else {
      console.error('Google Maps Service is not initialized');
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
        }}
      >
        <div className="w-10 h-1 bg-gray-700 self-center rounded-full cursor-pointer" onClick={toggleAddressInput} />
        <div className="w-full p-2 pt-4 flex justify-between items-center">
          <p className="text-left">{t('Distance')}</p>
          <p className="dark:text-dark7 pr-2">{distanceInKm} {t('km')}</p>
        </div>
        <hr className="w-full my-2 h-[0.5px] bg-gray-800" />
        <div className="flex self-start justify-start items-start w-full pb-2">
          <div className="flex flex-col items-center gap-1">
            <OriginIcon />
            <span>
              <div className="text-[0.15rem] text-dark7" style={{ lineHeight: '0.4rem', margin: '0' }}>
                |
              </div>
              <div className="text-[0.25rem] text-dark7" style={{ lineHeight: '0.4rem', margin: '0' }}>
                |
              </div>
              <div className="text-[0.15rem] text-dark7" style={{ lineHeight: '0.4rem', margin: '0' }}>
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
              <button onClick={() => handleEditClick(fromAddress)} className="cursor-pointer">
                <EditIcon />
              </button>
            </div>
            <div className="flex items-center p-3 justify-between rounded-md w-full">
              <div className="flex flex-col">
                <h3>{toAddress.name}</h3>
                <p className="dark:text-dark7">{toAddress.description}</p>
              </div>
              <button onClick={() => handleEditClick(toAddress)} className="cursor-pointer">
                <EditIcon />
              </button>
            </div>
          </div>
        </div>
        <button
          type="submit"
          onClick={handleSubmitRoute}
          className="bg-primary rounded-full font-bold p-4 w-full dark:text-dark1"
        >
          {t('Continue to Navigate')}
        </button>
      </form>
      {isEditing && editingAddress && (
        <CustomLocation
          address={editingAddress}
          onComplete={(updatedAddress: Address) =>
            handleComplete(updatedAddress, editingAddress.name === fromAddress.name ? 'from' : 'to')
          }
        />
      )}
    </div>
  );
}
