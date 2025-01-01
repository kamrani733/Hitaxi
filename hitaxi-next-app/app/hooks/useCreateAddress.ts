import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Address } from '../core/types/Address.type';
import { CreateAddress } from '../core/services/api/create-address';

export function useCreateAddress() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: (AddressObj: Address) => CreateAddress(AddressObj),
    onSuccess: () => {
      toast.success('Address added successfully');
      queryClient.invalidateQueries({ queryKey: ['Addresses'] });
      router.push('/profile/address');
    },
    onError: (error) => {
      toast.error(error.message);
      router.push('/profile/address');
      throw error;
    },
  });

  isPending
    ? toast.loading('Creating Address ...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');

  return { mutate, isPending };
}
