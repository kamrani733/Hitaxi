'use client';

import { useEffect, useState } from 'react';
import useGetSubscriptions from '@/app/core/services/hooks/stripe/useGetSubscriptions';
import { useBuySubscriptions } from '@/app/core/services/hooks/stripe/useBuySubscriptions';
import { useCreateCustomer } from '@/app/core/services/hooks/stripe/useCreateCustomer';
import toast from 'react-hot-toast';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { Spinner } from '@nextui-org/react';
import { StripeProduct } from '@/app/core/types/Stripe.type';
import PaymentItem from './payment-item';

export default function PaymentPage() {
  const { subscriptions, isLoading: isSubscriptionsLoading, isError } = useGetSubscriptions();

  const { mutate: createCustomer, isPending: isCreatingCustomer } = useCreateCustomer();
  const { User, isLoading: isUserLoading } = useGetUser();

  // Handle customer creation once when user data is available
  useEffect(() => {
    if (User?.email && User?.fullName && !isCreatingCustomer) {
      createCustomer({ userName: User.fullName, email: User.email });
    }
  }, [User, createCustomer, isCreatingCustomer]);

  if (isUserLoading)
    return (
      <h2 className="text-center mt-[200px] text-[20px] flex justify-center items-center gap-5">
        Loading user data <Spinner />
      </h2>
    );

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      {isSubscriptionsLoading ? (
        <div>Loading subscriptions...</div>
      ) : isError ? (
        <div className="text-red-500">Error loading subscriptions</div>
      ) : (
        <ul className="space-y-[24px]">
          {(subscriptions?.data as StripeProduct[])?.map((product) => (
            <PaymentItem key={product.id} product={product} User={User} />
          ))}
        </ul>
      )}

      {isCreatingCustomer && <div className="text-gray-500 text-sm">Initializing payment account...</div>}
    </div>
  );
}
