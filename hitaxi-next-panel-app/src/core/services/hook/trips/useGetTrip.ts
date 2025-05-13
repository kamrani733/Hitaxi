'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Trip } from '@/core/types/trip';
import { GetTrip } from '../../api/trip/get-trip';

export function useGetTrip() {
  const { mutate, isPending } = useMutation<Trip, Error, { id: string }>({
    mutationFn: async ({ id }) => {
      const res = await GetTrip({ id });
      return res; // ✅ Return only the Trip object
    },
    onSuccess: () => {
      console.log('Trip fetched successfully');
    },
    onError: (err) => {
      console.error('Failed to fetch trip:', err);
      toast.error('Failed to fetch trip');
    },
  });

  return { mutate, isPending };
}
