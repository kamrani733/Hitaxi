import { useMutation } from '@tanstack/react-query';
import { GetTripAddress } from '../../api/trip/get-trip-address';

export function useGetTripAddress() {
  const { mutate, isPending, data } = useMutation({
    mutationFn: (AddressId: string) => GetTripAddress(AddressId),
    onError: (error) => {
      console.log(error.message);
      throw error;
    },
  });

  return { mutate, isPending, data };
}
