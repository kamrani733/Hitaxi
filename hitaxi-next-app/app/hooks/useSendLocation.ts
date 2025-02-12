import { useMutation } from '@tanstack/react-query';
import { SendLocation } from '../core/services/api/send-location';

export function useSendLocation() {
  const { mutate, isPending, data } = useMutation({
    mutationFn: (location: { Lat: string | undefined; Lng: string | undefined; TripId?: string }) =>
      SendLocation(location),
    onSuccess: () => {},
    onError: (error) => {
      throw error;
    },
  });

  return { mutate, isPending, data };
}
