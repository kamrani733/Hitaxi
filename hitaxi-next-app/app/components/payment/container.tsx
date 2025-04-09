'use client';

import { StripeProduct } from '@/app/core/types/Stripe.type';
import PaymentItem from './payment-item';
import subscriptions from '@/app/config/mock/subscriptions.json';

export default function PaymentPage() {
  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <ul className="space-y-[24px]">
        {(subscriptions as StripeProduct[])?.map((product) => <PaymentItem key={product.id} product={product} />)}
      </ul>
    </div>
  );
}
