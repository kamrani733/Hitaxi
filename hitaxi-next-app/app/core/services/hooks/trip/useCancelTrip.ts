import { useMutation } from '@tanstack/react-query';
import { CancelTripType } from '@/app/core/types/CancelTrip.type';
import { CancelTrip } from '../../api/trip/cancel-trip';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

export function useCancelTrip() {
  const router = useRouter();
  const { t } = useTranslation('home');
  const { mutate, isPending, data, isSuccess } = useMutation({
    mutationFn: (Obj: { Body: CancelTripType; TripId: string }) => CancelTrip(Obj),
    onSuccess: () => {
      toast.success(t('Your FeedBacks Added successfully'));
    },
    onError: (error) => {
      toast.error(t('There was an error while setting your FeedBack'));
      throw error;
    },
  });

  isPending ? toast.loading(t('Setting Your FeedBack ...'), { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending, data, isSuccess };
}
