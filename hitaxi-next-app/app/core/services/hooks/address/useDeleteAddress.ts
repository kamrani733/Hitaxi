import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteAddress } from '../../api/address/delete-address';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';

export function useDeleteAddress() {
  const queryClient = useQueryClient();
  const { t } = useTranslation('profile');

  const { mutate, isPending } = useMutation({
    mutationFn: ({ AddressId }: { AddressId: string }) => DeleteAddress({ AddressId }),
    onSuccess: () => {
      toast.success(t('Address deleted successfully'));
      queryClient.invalidateQueries({ queryKey: ['Addresses'] });
    },
    onError: (error) => {
      toast.error(error.message);
      throw error;
    },
  });

  isPending ? toast.loading(t('Deleting Address ...'), { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending };
}
