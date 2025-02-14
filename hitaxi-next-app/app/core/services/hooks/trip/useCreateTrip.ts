import { useMutation } from '@tanstack/react-query';
import { CreateTrip } from '../../api/trip/create-trip';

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
