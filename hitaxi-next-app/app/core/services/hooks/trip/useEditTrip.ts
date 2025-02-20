import { useMutation } from '@tanstack/react-query';
import { EditTrip } from '../../api/trip/edit-trip';
import toast from 'react-hot-toast';
import { TripType } from '@/app/core/types/trip.type';

export function useEditTrip() {
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: ({
      variables: { status, totalCost, tip, finalCost, promos },
      tripId,
    }: {
      variables: {
        status: number;
        totalCost?: number;
        tip?: number;
        finalCost?: number;
        promos?: any;
      };
      tripId: string;
    }) =>
      EditTrip(
        {
          status,
          totalCost,
          tip,
          finalCost,
          promos,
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
