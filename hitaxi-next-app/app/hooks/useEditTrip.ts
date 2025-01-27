import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EditTrip } from '../core/services/api/edit-trip';
import toast from 'react-hot-toast';
import { TripType } from '../core/types/trip.type';

export function useEditTrip() {
  const queryClient = useQueryClient();

  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: ({
      variables: { Status, TotalCost, Tip, FinalCost, Promos },
      tripId,
    }: {
      variables: {
        Status: number;
        TotalCost?: number;
        Tip?: number;
        FinalCost?: number;
        Promos?: any;
      };
      tripId: string;
    }) =>
      EditTrip(
        {
          Status,
          TotalCost,
          Tip,
          FinalCost,
          Promos,
        } as TripType,
        tripId
      ),
    onError: (error) => {
      toast.error('Failed to update trip. Please try again.');
      throw error;
    },
    onSuccess: () => {
      toast.success('Trip updated successfully!');
    },
  });

  return { mutate, isPending, data, isSuccess };
}
