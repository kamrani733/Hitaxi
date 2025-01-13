import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Address } from '../core/types/Address.type';
import { CreateTripAddress } from '../core/services/api/create-trip-address';

export function useCreateTripAddress() {
  const { mutate, isPending, data } = useMutation({
    mutationFn: (AddressObj: Address) => CreateTripAddress(AddressObj),
    onSuccess: () => {
      //toast.success('Address added successfully');
    },
    onError: (error) => {
      console.log(error.message);
      throw error;
    },
  });

  //   isPending
  //     ? toast.loading('Creating Address ...', { id: 'LoadingToast' })
  //     : toast.dismiss('LoadingToast');

  return { mutate, isPending, data };
}
