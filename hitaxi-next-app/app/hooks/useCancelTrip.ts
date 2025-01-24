import { useMutation } from '@tanstack/react-query';
import { CancelTripType } from '../core/types/CancelTrip.type';
import { CancelTrip } from '../core/services/api/cancel-trip';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function useCancelTrip() {
  const router = useRouter();
  const { mutate, isPending, data } = useMutation({
    mutationFn: (Obj: { Body: CancelTripType; TripId: string }) => CancelTrip(Obj),
    onSuccess: () => {
      toast.success('Your FeedBacks Added successfully');
      router.push('home');
    },
    onError: (error) => {
      toast.error('There was an error while setting your FeedBack');
      throw error;
    },
  });

  isPending ? toast.loading('Setting Your FeedBack ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending, data };
}
