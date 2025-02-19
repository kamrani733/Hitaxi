'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useGetAllTrips from '@/app/core/services/hooks/trip/useGetAllTrips';
import { getItem, setItem } from '@/app/core/utils/storage.service';
import { TripType, TripTypeRes } from '@/app/core/types/trip.type';
import { useDispatch } from 'react-redux';
import { SetDropoffAddress, SetPickupAddress, SetTripObj } from '@/app/lib/features/TripSlice';
import { useGetAddressById } from '@/app/core/services/hooks/address/useGetAddessById';
import { Address, TripAddress } from '@/app/core/types/Address.type';

export default function CheckStepScript() {
  const CurrentStep = getItem('TaxiBookingStep');
  const dispatch = useDispatch();
  const router = useRouter();
  const { AllTrips } = useGetAllTrips();
  const { mutate: getFromAddress } = useGetAddressById();
  const { mutate: getToAddress } = useGetAddressById();

  // We'll hold the active trip (with status 3,4,5) in state.
  const [activeTrip, setActiveTrip] = useState<TripType | null>(null);
  // State variables to track if the addresses have been loaded.
  const [pickupAddress, setPickupAddress] = useState<TripAddress | null>(null);
  const [dropoffAddress, setDropoffAddress] = useState<TripAddress | null>(null);

  // 1. Check for a trip with status 3, 4, or 5.
  useEffect(() => {
    if (AllTrips && AllTrips.data.length > 0) {
      const tripWithStatus = AllTrips.data.find((trip: TripType) => [3, 4, 5].includes(trip.status));
      if (tripWithStatus) {
        // Store the trip object and set it as active.
        dispatch(SetTripObj(tripWithStatus));
        setActiveTrip(tripWithStatus);
      } else if (CurrentStep) {
        // Fallback navigation if no active trip is found.
        if (CurrentStep.step === 'select-car' || CurrentStep.step === 'select-payment') {
          router.push('/select-car');
        } else if (CurrentStep.step === 'search-driver') {
          router.push('/searching-driver');
        } else if (CurrentStep.step === 'trip') {
          router.push('/trip');
        }
      }
    }
  }, [AllTrips, CurrentStep, dispatch, router]);

  // 2. Once an active trip is set, fetch the addresses.
  useEffect(() => {
    if (activeTrip) {
      // Get pickup address.
      getFromAddress(
        { AddressId: activeTrip.pickupId },
        {
          onSuccess: (fromAddress) => {
            // Always validate API response
            if (fromAddress?.data) {
              const { lat, lng, name, description, id } = fromAddress.data;

              dispatch(
                SetPickupAddress({
                  lat: parseFloat(lat),
                  lng: parseFloat(lng),
                  name: name || '',
                  description: description || '',
                  id: id || 'pickup',
                })
              );
            }
          },
          onError: (error) => {
            console.error('Failed to fetch pickup address:', error);
            // Consider adding error state handling here
          },
        }
      );
    }
  }, [activeTrip, dispatch, getFromAddress]);

  // 2. Once an active trip is set, fetch the addresses.
  useEffect(() => {
    if (activeTrip) {
      // Get pickup address.
      getFromAddress(
        { AddressId: activeTrip.pickupId },
        {
          onSuccess: (fromAddress) => {
            // Always validate API response
            if (fromAddress?.data) {
              const { lat, lng, name, description, id } = fromAddress.data;

              dispatch(
                SetDropoffAddress({
                  lat: parseFloat(lat),
                  lng: parseFloat(lng),
                  name: name || '',
                  description: description || '',
                  id: id || 'pickup',
                })
              );
              setPickupAddress(fromAddress.data);
            }
          },
          onError: (error) => {
            console.error('Failed to fetch pickup address:', error);
            // Consider adding error state handling here
          },
        }
      );
      getToAddress(
        { AddressId: activeTrip.dropOffId },
        {
          onSuccess: (toAddress) => {
            // Always validate API response
            if (toAddress?.data) {
              const { lat, lng, name, description, id } = toAddress.data;

              dispatch(
                SetDropoffAddress({
                  lat: parseFloat(lat),
                  lng: parseFloat(lng),
                  name: name || '',
                  description: description || '',
                  id: id || 'dropoff',
                })
              );
              setDropoffAddress(toAddress.data);
            }
          },
          onError: (error) => {
            console.error('Failed to fetch pickup address:', error);
            // Consider adding error state handling here
          },
        }
      );
    }
  }, [activeTrip, dispatch, getFromAddress, getToAddress]);

  // 3. When both addresses are loaded, update the step and navigate.
  useEffect(() => {
    if (pickupAddress && dropoffAddress) {
      console.log('Both addresses loaded, navigating to trip page.');
      // Update TaxiBookingStep so that the trip page (TripMap) recognizes it.
      const fullTripInfo = {
        ...activeTrip,
        id: activeTrip?.id,
        // You can add other details (like carType, tripCost, promos, etc.) here if needed.
      };
      console.log('fullTripInfo', fullTripInfo);
      setItem('TaxiBookingStep', { step: 'trip', information: fullTripInfo });
      router.push('/trip');
    }
  }, [pickupAddress, dropoffAddress, router]);

  return null;
}
