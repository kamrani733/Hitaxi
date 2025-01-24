/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import { useAssignCar } from '@/app/hooks/useAssignCar';
import { useAssignPromo } from '@/app/hooks/useAssignPromo';
import { useEditTrip } from '@/app/hooks/useEditTrip';
import useGetTripById from '@/app/hooks/useGetTripById';
import { RootState } from '@/app/lib/store';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';

type PropsType = {
  setShowNotFound: (N: boolean) => void;
};

export default function TripConnectionScripts({ setShowNotFound }: PropsType) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const router = useRouter();
  const TripInformations = useSelector((state: RootState) => state.TripInformations);
  const { mutate: AssignPromo } = useAssignPromo();
  const { mutate: AssignCar, isPending: isAddingCar } = useAssignCar();
  const { mutate: EditTrip, isPending: isEditingTrip, data: UpdatedTripData } = useEditTrip();
  const [isWaitingForDriver, setIsWaitingForDriver] = useState(false);
  const { Trip: CurrentTrip, isLoading: FetchingTripInterval } = useGetTripById(
    TripInformations.PendingTripResponseObj ? TripInformations.PendingTripResponseObj.id : '0'
  );
  const [lastCost, setLastCost] = useState<any>(TripInformations.tripCost);
  // eslint-disable-next-line no-undef
  let intervalId: NodeJS.Timeout;

  const AssignPromosOperation = () => {
    let Promos = TripInformations.promos;
    let CostWithPromotion = TripInformations.tripCost;
    // console.log('cost', CostWithPromotion);
    if (Promos.length > 0) {
      for (let index = 0; index < Promos.length; index++) {
        let currPercentage = Promos[index].offPercentage;
        CostWithPromotion = (Number(CostWithPromotion) * (100 - currPercentage)) / 100;
        // console.log('Cost Promo', CostWithPromotion);
        AssignPromo({
          PromoId: Promos[index].id,
          AppiledAmount: Number(CostWithPromotion),
          TripId: TripInformations.PendingTripResponseObj.id,
        });
      }
    }

    setLastCost(CostWithPromotion);
  };
  const AssignCarOperation = () => {
    if (TripInformations.PendingTripResponseObj) {
      console.log('step 3 completed');
      AssignCar({
        TripId: TripInformations.PendingTripResponseObj.id,
        Type: Number(TripInformations.carType),
      });
    }
  };

  useEffect(() => {
    AssignPromosOperation();
    AssignCarOperation();

    // checking are we in Booking flow or not
    if (TripInformations.PendingTripResponseObj.id == undefined) {
      toast.error('Please First Start your trip');
      router.push('/home');
    }
  }, []);
  // 5 - Waiting for Driver:
  useEffect(() => {
    if (isWaitingForDriver) {
      intervalId = setInterval(() => {
        queryClient.invalidateQueries({ queryKey: ['Trip', TripInformations.PendingTripResponseObj.id] });
      }, 5000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId); // Clean up the interval
      }
    };
  }, [isWaitingForDriver, queryClient, TripInformations.PendingTripResponseObj]);

  // 4 - Setting Trip to Searching for driver
  useEffect(() => {
    if (!isAddingCar && !isWaitingForDriver) {
      console.log('Step final, change trip status');
      EditTrip({
        variables: {
          Status: 1,
          TotalCost: Number(TripInformations.tripCost),
          Tip: TripInformations.PendingTripResponseObj.tip,
          FinalCost: lastCost,
        },
        tripId: TripInformations.PendingTripResponseObj.id,
      });
      setIsWaitingForDriver(true);
    }
  }, [isAddingCar]);

  useEffect(() => {}, [CurrentTrip]);
  // check if it accepted or not found
  useEffect(() => {
    console.log('current trip', CurrentTrip);

    if (CurrentTrip?.data.status == 3) {
      AcceptedTripHandler();
    }
    if (CurrentTrip?.data.status == 2) {
      NotFoundTripHandler();
    }
<<<<<<< HEAD
  }, [CurrentTrip, isWaitingForDriver]);
=======
    if (CurrentTrip?.data.status == 5) {
      router.push('/trip-completed');
      toast.success('Trip Completed!');
    }
  }, [CurrentTrip]);
>>>>>>> f8e7e6b (Trip Review Added)

  const AcceptedTripHandler = () => {
    router.push('/trip');
    toast.success('your trip accepted');
  };
  const NotFoundTripHandler = () => {
    setShowNotFound(true);
  };

  return null;
}
