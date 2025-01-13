import { useMutation } from '@tanstack/react-query';
import { TripType } from '../core/types/trip.type';
import { CreateTrip } from '../core/services/api/create-trip';

export function useCreateTrip() {
  const { mutate, isPending, data } = useMutation({
    mutationFn: (TripObj: any) => CreateTrip(TripObj),
    onSuccess: () => {},
    onError: (error) => {
      throw error;
    },
  });

  return { mutate, isPending, data };
}
