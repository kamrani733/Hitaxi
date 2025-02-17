import { useMutation } from '@tanstack/react-query';
import { Address } from '@/app/core/types/Address.type';
import { CreateTripAddress } from '../../api/trip/create-trip-address';

export function useCreateTripAddress() {
  const { mutate, isPending, data } = useMutation({
    mutationFn: (AddressObj: Address) => CreateTripAddress(AddressObj),
    onError: (error) => {
      console.log(error.message);
      throw error;
    },
  });

  return { mutate, isPending, data };
}
