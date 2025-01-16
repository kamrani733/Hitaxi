import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EditTrip } from '../core/services/api/edit-trip';
import toast from 'react-hot-toast';
import { List } from 'lodash';
import { TripType } from '../core/types/trip.type';

export function useEditTrip() {
  const queryClient = useQueryClient();
  const { mutate, isPending, data } = useMutation({
    mutationFn: ({
      variables: { Status, TotalCost, Tip, FinalCost, Promos },
      tripId,
    }: {
      variables: {
        Status: number;
        TotalCost: number;
        Tip: number;
        FinalCost: number;
        Promos: List<string>;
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
    onSuccess: () => {
      console.log('data', data);
      toast.success('Profile updated successfully');
    },
    onError: (error) => {
      toast.error('Profile not updated successfully');
      throw error;
    },
  });

  isPending ? toast.loading('Saving ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending, data };
}
