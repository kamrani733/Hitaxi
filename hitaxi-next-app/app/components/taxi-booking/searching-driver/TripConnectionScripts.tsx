/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import { getItem, setItem } from '@/app/core/utils/storage.service';
import { useAssignCar } from '@/app/core/services/hooks/trip/useAssignCar';
import { useAssignPromo } from '@/app/core/services/hooks/trip/useAssignPromo';
import { useEditTrip } from '@/app/core/services/hooks/trip/useEditTrip';
import useGetTripById from '@/app/core/services/hooks/trip/useGetTripById';
import { SetAllInformations } from '@/app/lib/features/TripSlice';
import { RootState } from '@/app/lib/store';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { INTERVALS } from '@/app/config/config';

type PropsType = {
  setShowNotFound: (N: boolean) => void;
};

export default function TripConnectionScripts({ setShowNotFound }: PropsType) {
  const router = useRouter();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const TripInformations = useSelector((state: RootState) => state.TripInformations);
  const { mutate: AssignPromo } = useAssignPromo();
  const { mutate: AssignCar, isPending: isAddingCar, isSuccess: isCarSuccess } = useAssignCar();
  const { mutate: EditTrip, isPending: isEditingTrip, data: UpdatedTripData } = useEditTrip();
  const [isWaitingForDriver, setIsWaitingForDriver] = useState(false);
  const { Trip: CurrentTrip, isLoading: FetchingTripInterval } = useGetTripById(
    TripInformations.PendingTripResponseObj ? TripInformations.PendingTripResponseObj.id : '0'
  );
  const [lastCost, setLastCost] = useState<any>(TripInformations.tripCost);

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
    const currentStep = getItem('TaxiBookingStep');
    if (currentStep.step === 'search-driver') {
      dispatch(SetAllInformations(currentStep.information));
      setIsWaitingForDriver(true);
    } else {
      AssignPromosOperation();
      AssignCarOperation();
    }
  }, []);

  // 4 - Setting Trip to Searching for driver
  useEffect(() => {
    if (isCarSuccess) {
      console.log('Step final, change trip status');
      EditTrip({
        variables: {
          status: 1,
          totalCost: Number(TripInformations.tripCost),
          tip: TripInformations.PendingTripResponseObj.tip,
          finalCost: lastCost,
        },
        tripId: TripInformations.PendingTripResponseObj.id,
      });

      setItem('TaxiBookingStep', { step: 'search-driver', information: TripInformations });
      setIsWaitingForDriver(true);
    }
  }, [isCarSuccess]);

  // 5 - Waiting for Driver:
  useEffect(() => {
    // eslint-disable-next-line no-undef
    let intervalId: NodeJS.Timeout;

    if (isWaitingForDriver) {
      intervalId = setInterval(() => {
        queryClient.invalidateQueries({ queryKey: ['Trip', TripInformations.PendingTripResponseObj.id] });
      }, INTERVALS.TRIP_CONNECTION_SCRIPT);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId); // Clean up the interval
      }
    };
  }, [isWaitingForDriver, queryClient, TripInformations.PendingTripResponseObj]);

  // 6 - check if it accepted or not found
  useEffect(() => {
    if (CurrentTrip?.data.status == 3) {
      AcceptedTripHandler();
    }
    if (CurrentTrip?.data.status == 2) {
      NotFoundTripHandler();
    }
  }, [CurrentTrip]);

  const AcceptedTripHandler = () => {
    setItem('TaxiBookingStep', { step: 'trip', information: TripInformations });
    router.push('/trip');
    toast.success('your trip accepted');
  };
  const NotFoundTripHandler = () => {
    setShowNotFound(true);
  };

  return null;
}
