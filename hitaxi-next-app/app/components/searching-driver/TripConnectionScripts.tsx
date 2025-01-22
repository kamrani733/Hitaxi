/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import { useAssignCar } from '@/app/hooks/useAssignCar';
import { useAssignPromo } from '@/app/hooks/useAssignPromo';
import { useCreateTrip } from '@/app/hooks/useCreateTrip';
import { useCreateTripAddress } from '@/app/hooks/useCreateTripAddress';
import { useEditTrip } from '@/app/hooks/useEditTrip';
import useGetTripById from '@/app/hooks/useGetTripById';
import { RootState } from '@/app/lib/store';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';

export default function TripConnectionScripts() {
  const queryClient = useQueryClient();
  const TripInformations = useSelector((state: RootState) => state.TripInformations);
  const [pickupId, setPickupId] = useState<string>();
  const [dropOffId, setDropOffId] = useState<string>();
  const { mutate: CreateDropOff, data: DropOffData } = useCreateTripAddress();
  const { mutate: CreatePickUp, data: PickUpData } = useCreateTripAddress();
  const { mutate: AssignPromo } = useAssignPromo();
  const { mutate: AssignCar, isPending: isAddingCar } = useAssignCar();
  const { mutate: CreateTrip, isPending: isCreatingTrip, data: TripData } = useCreateTrip();
  const { mutate: EditTrip, isPending: isEditingTrip, data: UpdatedTripData } = useEditTrip();
  const [isWaitingForDriver, setIsWaitingForDriver] = useState(false);
  const { Trip: CurrentTrip, isLoading: FetchingTripInterval } = useGetTripById(TripData ? TripData.data.id : '0');

  // // 1 - Getting Addresses Id From Createing them:
  // const CreateAddresses = async () => {
  //   CreateDropOff(TripInformations.Basics.DropOffObj);
  //   CreatePickUp(TripInformations.Basics.PickUpObj);
  // };
  // useEffect(() => {
  //   CreateAddresses();
  // }, []);
  // useEffect(() => {
  //   setDropOffId(DropOffData?.data.id);
  //   console.log('DropOff Id:', DropOffData?.data.id);
  // }, [DropOffData]);
  // useEffect(() => {
  //   setPickupId(PickUpData?.data.id);
  //   console.log('Pickup Id:', PickUpData?.data.id);
  // }, [PickUpData]);

  // // 2 - Createing Trip on Pending:
  // useEffect(() => {
  //   if (dropOffId && pickupId) {
  //     CreateTrip({
  //       Status: 0,
  //       PickupId: PickUpData?.data.id,
  //       DropOffId: DropOffData?.data.id,
  //       Distance: TripInformations.Basics.Distance,
  //     });
  //   }
  // }, [dropOffId, pickupId]);

  // 3 - Adding Promo and Car To Trip:
  const AssignPromosOperation = () => {
    if (TripData) {
      console.log(`setp 2 completed with ${TripData.data.id} Trip Id`);
      let Promos = TripInformations.promos;
      let CostWithPromotion = TripInformations.tripCost;

      for (let index = 0; index < TripInformations.promos.length; index++) {
        let currPercentage = Promos[index].offPercentage;
        CostWithPromotion = (Number(CostWithPromotion) * (100 - currPercentage)) / 100;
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
      console.log('step 3 completed');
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

  // 4 - Setting Trip to Searching for driver
  useEffect(() => {
    if (TripData && !isAddingCar) {
      console.log('Step final, change trip status');
      EditTrip({
        variables: {
          Status: 1,
          TotalCost: TripData.status,
          Tip: TripData.data.tip,
          FinalCost: TripData.status,
          Promos: TripData.data.Promos,
        },
        tripId: TripData.data.id,
      });
      setIsWaitingForDriver(true);
    }
  }, [isAddingCar]);

  // 5 - Waiting for Driver:
  useEffect(() => {
    if (isWaitingForDriver) {
      setInterval(() => {
        queryClient.invalidateQueries({ queryKey: ['Trip', TripData?.data.id] });
      }, 5000);
    }
  }, [isWaitingForDriver]);

  // check if it accepted or not found
  useEffect(() => {
    if (CurrentTrip?.data.status == 3) {
      AcceptedTripHandler();
    }
    if (CurrentTrip?.data.status == 2) {
      NotFoundTripHandler();
    }
  }, [CurrentTrip]);

  const AcceptedTripHandler = () => {
    toast.success('your trip accepted');
  };
  const NotFoundTripHandler = () => {
    toast.success('No Trip Found');
  };

  return null;
}
