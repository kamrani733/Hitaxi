import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { TripPrices } from '../core/services/api/trip-prices';

export function useGetTripPrices() {
  const { mutate, isPending, data } = useMutation({
    mutationFn: (TripId: string) => TripPrices(TripId),
    onSuccess: () => {},
    onError: (err) => {
      toast.error(err.message);
    },
  });

  isPending ? toast.loading('Getting Prices ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending, data };
}
