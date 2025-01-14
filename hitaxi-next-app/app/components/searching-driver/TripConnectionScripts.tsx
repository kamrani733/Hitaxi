/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import { useAssignCar } from '@/app/hooks/useAssignCar';
import { useAssignPromo } from '@/app/hooks/useAssignPromo';
import { useCreateTrip } from '@/app/hooks/useCreateTrip';
import { useCreateTripAddress } from '@/app/hooks/useCreateTripAddress';
import { RootState } from '@/app/lib/store';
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
  const { mutate: AssignPromo } = useAssignPromo();
  const { mutate: AssignCar } = useAssignCar();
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
        PickupId: PickUpData?.data.id,
        DropOffId: DropOffData?.data.id,
        Distance: TripInformations.Basics.Distance,
      });
    }
  }, [dropOffId, pickupId]);

  // 3 - Adding Promo To Trip:
  const AssignPromosOperation = () => {
    if (TripData) {
      console.log(`setp 2 completed with ${TripData.data.id} Trip Id`);
      let Promos = TripInformations.promos;
      let CostWithPromotion = TripInformations.tripCost;

      for (let index = 0; index < TripInformations.promos.length; index++) {
        let currPercentage = Promos[index].offPercentage;
        CostWithPromotion =
          (Number(CostWithPromotion) * (100 - currPercentage)) / 100;
        console.log(CostWithPromotion);
        AssignPromo({
          PromoId: Promos[index].id,
          AppiledAmount: Number(CostWithPromotion),
          TripId: TripData.data.id,
        });
      }
    }
  };
  const AssignCarOperation = () => {
    if (TripData) {
      AssignCar({
        TripId: TripData.data.id,
        Type: Number(TripInformations.carType),
      });
    }
  };

  useEffect(() => {
    AssignPromosOperation();
    AssignCarOperation();
  }, [TripData]);

  return null;
}
