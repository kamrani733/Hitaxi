import { useMutation } from '@tanstack/react-query';
import { AssignPromo } from '../../api/trip/assign-promo';
import { profileToTrip } from '@/app/core/types/promo.type';
import { useTranslation } from 'react-i18next';

export function useAssignPromo() {
  const { t } = useTranslation('home');
  const { mutate, isPending, data } = useMutation({
    mutationFn: (PromoObj: profileToTrip) => AssignPromo(PromoObj),
    onSuccess: () => {
      console.log(t('Promo added successfully'));
    },
    onError: (error) => {
      throw error;
    },
  });

  return { mutate, isPending, data };
}
