'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useGetAllTrips from '@/app/core/services/hooks/trip/useGetAllTrips';
import { getItem, setItem } from '@/app/core/utils/storage.service';
import { TripType } from '@/app/core/types/trip.type';
import { useDispatch } from 'react-redux';
import { SetDropoffAddress, SetPickupAddress, SetTripObj } from '@/app/lib/features/TripSlice';
import { useGetAddressById } from '@/app/core/services/hooks/address/useGetAddessById';
import { TripAddress } from '@/app/core/types/Address.type';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useQueryClient } from '@tanstack/react-query';

export default function CheckStepScript() {
  const { User, isLoading: isUserLoading } = useGetUser();

  const CurrentStep = getItem('TaxiBookingStep');
  const dispatch = useDispatch();
  const router = useRouter();
  const { AllTrips } = useGetAllTrips(User?.id);
  const { mutate: getFromAddress } = useGetAddressById();
  const { mutate: getToAddress } = useGetAddressById();

  // We'll hold the active trip (with status 3,4,5) in state.
  const [activeTrip, setActiveTrip] = useState<TripType | null>(null);
  // State variables to track if the addresses have been loaded.
  const [pickupAddress, setPickupAddress] = useState<TripAddress | null>(null);
  const [dropoffAddress, setDropoffAddress] = useState<TripAddress | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const fetchData = async () => {
      if (isUserLoading) return;
      if (AllTrips && AllTrips.data.length > 0) return;
      await queryClient.invalidateQueries({
        queryKey: ['AllTrips'],
      });
    };
    fetchData();
    /* eslint-disable react-hooks/exhaustive-deps */
  }, [isUserLoading, queryClient]);
  // 1. Check for a trip with status 3, 4, or 5.
  useEffect(() => {
    if (AllTrips && AllTrips.data.length > 0) {
      const tripWithStatus = AllTrips.data.find((trip: TripType) => [3, 4, 6].includes(trip.status));
      if (tripWithStatus.status == 6) {
        return;
      } else if (tripWithStatus) {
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
              const { lat, lng, addressName, addressDetail, id } = fromAddress.data;

              dispatch(
                SetPickupAddress({
                  lat: parseFloat(lat),
                  lng: parseFloat(lng),
                  name: addressName || '',
                  description: addressDetail || '',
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
              const { lat, lng, addressName, addressDetail, id } = toAddress.data;

              dispatch(
                SetDropoffAddress({
                  lat: parseFloat(lat),
                  lng: parseFloat(lng),
                  name: addressName || '',
                  description: addressDetail || '',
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
      if (activeTrip?.status == 6) return;
      setItem('TaxiBookingStep', { step: 'trip', information: activeTrip });
      router.push('/trip');
    }
    /* eslint-disable react-hooks/exhaustive-deps */
  }, [pickupAddress, dropoffAddress, router]);

  return null;
}
