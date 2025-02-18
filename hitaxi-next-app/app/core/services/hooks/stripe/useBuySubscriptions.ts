import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { BuySubscription } from '../../api/payment/buy-subscription';

export function useBuySubscriptions() {
  const { mutate, isPending } = useMutation({
    mutationFn: ({ priceId, email }: { priceId: string; email: string }) => BuySubscription(priceId, email),
    onSuccess: (data) => {
      window.location.href = data.data.url; // Redirect to Stripe Checkout
    },
    onError: (error) => toast.error(`Error: ${error.message || 'Failed to process payment'}`),
  });

  isPending ? toast.loading('Saving ...', { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending };
}
