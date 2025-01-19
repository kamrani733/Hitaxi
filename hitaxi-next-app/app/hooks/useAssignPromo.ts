import { useMutation } from '@tanstack/react-query';
import { AssignPromo } from '../core/services/api/assign-promo';
import { profileToTrip } from '../core/types/promo.type';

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
