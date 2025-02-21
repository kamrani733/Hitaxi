import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { GetAddress } from '../../api/address/get-address';

export function useGetAddressById() {
  const { mutate, isPending } = useMutation({
    mutationFn: ({ AddressId }: { AddressId: string }) => GetAddress({ AddressId }), // Pass an object instead of separate arguments
    onMutate: () => {
      toast.loading('Loding the Active Trip Info...', { id: 'LoadingToast' }); // show loading toast when mutation starts
    },
    onSuccess: () => {
      console.log('Address Recieved successfully');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Something went wrong In fetching address');
    },
    onSettled: () => {
      toast.dismiss('LoadingToast'); // dismiss the loading toast once mutation is settled (success or error)
    },
  });

  return { mutate, isPending };
}
