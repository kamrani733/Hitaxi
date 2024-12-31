import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteAddress } from '../core/services/api/delete-address';
import toast from 'react-hot-toast';

export function useDeleteAddress() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ AddressId }: { AddressId: string }) =>
      DeleteAddress({ AddressId }),
    onSuccess: () => {
      toast.success('Address deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['Addresses'] });
    },
    onError: (error) => {
      toast.error(error.message);
      throw error;
    },
  });

  isPending
    ? toast.loading('Deleting Address ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');

  return { mutate, isPending };
}
