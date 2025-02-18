'use client';

import { useEffect, useState } from 'react';
import useGetSubscriptions from '@/app/core/services/hooks/stripe/useGetSubscriptions';
import { useBuyCustomAmount } from '@/app/core/services/hooks/stripe/useCustomPayment';
import { useBuySubscriptions } from '@/app/core/services/hooks/stripe/useBuySubscriptions';
import { useCreateCustomer } from '@/app/core/services/hooks/stripe/useCreateCustomer';
import toast from 'react-hot-toast';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';

// Define TypeScript interfaces for Stripe objects
interface StripeProduct {
  id: string;
  name: string;
  description?: string;
  defaultPrice?: {
    id: string;
    unitAmount: number;
    currency: string;
  };
}

export default function PaymentPage() {
  const { subscriptions, isLoading: isSubscriptionsLoading, isError } = useGetSubscriptions();
  const { mutate: buySubscription, isPending: isBuyingSubscription } = useBuySubscriptions();
  const { mutate: buyCustomAmount, isPending: isBuyingCustom } = useBuyCustomAmount();
  const { mutate: createCustomer, isPending: isCreatingCustomer } = useCreateCustomer();
  const { User, isLoading: isUserLoading } = useGetUser();

  const [customAmount, setCustomAmount] = useState('');

  // Handle customer creation once when user data is available
  useEffect(() => {
    if (User?.email && User?.fullName && !isCreatingCustomer) {
      createCustomer(
        { userName: User.fullName, email: User.email },
        {
          onSuccess: () => toast.success('Customer account ready!'),
          onError: () => toast.error('Failed to initialize payment account'),
        }
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [User]);

  // Handle customer creation once when user data is available
  useEffect(() => {
    if (User?.email && User?.fullName && !isCreatingCustomer) {
      createCustomer(
        { userName: User.fullName, email: User.email },
        {
          onSuccess: () => toast.success('Customer account ready!'),
          onError: () => toast.error('Failed to initialize payment account'),
        }
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [User]);

  const handleBuySubscription = (priceId: string) => {
    if (!User.email) {
      toast.error('Authentication required');
      return;
    }
    buySubscription({ priceId, email: User.email });
  };

  const handleBuyCustomAmount = () => {
    const amount = parseFloat(customAmount);
    if (!User?.email) {
      toast.error('Authentication required');
      return;
    }
    if (isNaN(amount) || amount < 1) {
      toast.error('Please enter at least $1');
      return;
    }
    buyCustomAmount({ amount, email: User.email, currency: 'UAH' });
  };

  if (isUserLoading) return <div>Loading user data...</div>;

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Subscription Plans</h1>

      {isSubscriptionsLoading ? (
        <div>Loading subscriptions...</div>
      ) : isError ? (
        <div className="text-red-500">Error loading subscriptions</div>
      ) : (
        <ul className="space-y-4">
          {(subscriptions?.data as StripeProduct[])?.map((product) => (
            <li key={product.id} className="border p-4 rounded-lg flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg">{product.name}</h3>
                {product.description && <p className="text-gray-600">{product.description}</p>}
                {product.defaultPrice && (
                  <p className="mt-1">Raw Amount: {(product.defaultPrice.unitAmount / 100).toFixed(2)} $</p>
                )}
              </div>
              <button
                onClick={() => product.defaultPrice && handleBuySubscription(product.defaultPrice.id)}
                disabled={isBuyingSubscription || !product.defaultPrice}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
              >
                {isBuyingSubscription ? 'Processing...' : 'Subscribe'}
              </button>
            </li>
          ))}
        </ul>
      )}

      <section className="pt-6 border-t">
        <h2 className="text-xl font-bold mb-4">Custom Payment</h2>
        <div className="space-y-4">
          <input
            type="number"
            placeholder="Enter amount in USD"
            min="1"
            step="0.01"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            className="border p-2 w-full rounded"
          />
          <button
            onClick={handleBuyCustomAmount}
            disabled={isBuyingCustom}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            {isBuyingCustom ? 'Processing...' : 'Make Custom Payment'}
          </button>
        </div>
      </section>

      {isCreatingCustomer && <div className="text-gray-500 text-sm">Initializing payment account...</div>}
    </div>
  );
}
