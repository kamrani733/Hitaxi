'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { CancelTaxi } from '../core/services/api/trip';

export function useCancelTaxi() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ id, reasons }: { id: string, reasons: object }) => CancelTaxi(id, reasons),
    onSuccess: () => {
      toast.success('Taxi canceled');
      router.push('/home');
    },
    onError: (err) => {
      toast.error(err.message);
    }
  });

  isPending
    ? toast.loading('Canceling...', { id: 'LoadingToast' })
    : toast.dismiss('LoadingToast');

  return { mutate };
}