import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Address } from '../core/types/Address.type';
import { EditAddress } from '../core/services/api/edit-address';

export function useEditAddress() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: ({
      AddressId,
      AddressObj,
    }: {
      AddressId: string;
      AddressObj: Address;
    }) => EditAddress({ AddressId, AddressObj }), // Pass an object instead of separate arguments
    onMutate: () => {
      toast.loading('Editing address...', { id: 'LoadingToast' }); // show loading toast when mutation starts
    },
    onSuccess: () => {
      toast.success('Address edited successfully');
      queryClient.invalidateQueries({ queryKey: ['Addresses'] }); // invalidate Addresses query to refetch the updated list
      router.push('/profile/address'); // navigate to address list
    },
    onError: (error: any) => {
      toast.error(error.message || 'Something went wrong');
      router.push('/profile/address'); // redirect in case of error
    },
    onSettled: () => {
      toast.dismiss('LoadingToast'); // dismiss the loading toast once mutation is settled (success or error)
    },
  });

  return { mutate, isPending };
}
