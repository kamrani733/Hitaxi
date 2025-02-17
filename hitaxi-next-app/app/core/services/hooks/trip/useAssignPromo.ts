import { useMutation } from '@tanstack/react-query';
import { AssignPromo } from '../../api/trip/assign-promo';
import { profileToTrip } from '@/app/core/types/promo.type';

export function useAssignPromo() {
  const { mutate, isPending, data } = useMutation({
    mutationFn: (PromoObj: profileToTrip) => AssignPromo(PromoObj),
    onSuccess: () => {
      console.log('Promo added successfully');
    },
    onError: (error) => {
      throw error;
    },
  });

  return { mutate, isPending, data };
}
