import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { TripPrices } from '../../api/trip/trip-prices';
import { useTranslation } from 'react-i18next';

export function useGetTripPrices() {
  const { t } = useTranslation('home');
  const { mutate, isPending, data } = useMutation({
    mutationFn: (TripId: string) => TripPrices(TripId),
    onSuccess: () => {},
    onError: (err) => {
      toast.error(err.message);
    },
  });

  isPending ? toast.loading(t('Getting Prices ...'), { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending, data };
}
