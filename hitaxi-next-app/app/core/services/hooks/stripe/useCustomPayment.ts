import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { BuyCustomAmount } from '../../api/payment/buy-custom-amount';

export function useBuyCustomAmount() {
  const { mutate, isPending } = useMutation({
    mutationFn: ({ amount, email, currency }: { amount: number; email: string; currency: string }) =>
      BuyCustomAmount(email, amount, currency),
    onSuccess: (data) => {
      window.location.href = data.data.url; // Redirect to Stripe Checkout
    },
    onError: (error) => {
      toast.error('There is a problem with Product');
      throw error;
    },
  });

  isPending ? toast.loading('Saving ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending };
}
