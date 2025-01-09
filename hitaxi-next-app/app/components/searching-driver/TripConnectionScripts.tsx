/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import { useCreateTrip } from '@/app/hooks/useCreateTrip';
import { useCreateTripAddress } from '@/app/hooks/useCreateTripAddress';
import { RootState } from '@/app/lib/store';
import { RequestInit } from 'next/dist/server/web/spec-extension/request';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

export default function TripConnectionScripts() {
  const TripInformations = useSelector(
    (state: RootState) => state.TripInformations
  );
  const [pickupId, setPickupId] = useState<string>();
  const [dropOffId, setDropOffId] = useState<string>();
  const { mutate: CreateDropOff, data: DropOffData } = useCreateTripAddress();
  const { mutate: CreatePickUp, data: PickUpData } = useCreateTripAddress();
  const {
    mutate: CreateTrip,
    isPending: isCreatingTrip,
    data: TripData,
  } = useCreateTrip();

  // 1 - Getting Addresses Id From Createing them:
  const CreateAddresses = async () => {
    CreateDropOff(TripInformations.Basics.DropOffObj);
    CreatePickUp(TripInformations.Basics.PickUpObj);
  };
  useEffect(() => {
    CreateAddresses();
  }, []);
  useEffect(() => {
    setDropOffId(DropOffData?.data.id);
    console.log('DropOff Id:', DropOffData?.data.id);
  }, [DropOffData]);
  useEffect(() => {
    setPickupId(PickUpData?.data.id);
    console.log('Pickup Id:', PickUpData?.data.id);
  }, [PickUpData]);

  // 2 - Createing Trip on Pending:
  useEffect(() => {
    if (dropOffId && pickupId) {
      CreateTrip({
        Status: 0,
        DriverId: '',
        PickupId: PickUpData?.data.id,
        DropOffId: DropOffData?.data.id,
        Distance: TripInformations.Basics.Distance,
      });
    }
  }, [dropOffId, pickupId]);

  // 3 - Adding Promo To Trip:
  useEffect(() => {
    if (TripData) {
      console.log('setp 2 completed');
      console.log(TripData);
    }
  }, [TripData]);

  return null;
}
