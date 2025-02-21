import { useBuySubscriptions } from '@/app/core/services/hooks/stripe/useBuySubscriptions';
import { StripeProduct } from '@/app/core/types/Stripe.type';
import React from 'react';
import toast from 'react-hot-toast';

export default function PaymentItem({ product, User }: { product: StripeProduct; User: any }) {
  const { mutate: buySubscription, isPending: isBuyingSubscription } = useBuySubscriptions();

  const handleBuySubscription = (priceId: string) => {
    if (!User.email) {
      toast.error('Authentication required');
      return;
    }
    buySubscription({ priceId, email: User.email });
  };

  return (
    <li
      key={product.id}
      className=" dark:bg-dark2 bg-white shadow-customLight p-4 rounded-[20px] flex items-center justify-between pl-6"
    >
      <div>
        <h3 className="font-semibold text-lg">{product.name}</h3>
        {product.description && <p className="dark:text-white text-black opacity-50">{product.description}</p>}
        {product.defaultPrice && (
          <p className="mt-5">Raw Amount: {(product.defaultPrice.unitAmount / 100).toFixed(2)} $</p>
        )}
      </div>
      <button
        onClick={() => product.defaultPrice && handleBuySubscription(product.defaultPrice.id)}
        disabled={isBuyingSubscription || !product.defaultPrice}
        className="bg-primary hover:scale-105 transition-all text-[15px] font-semibold text-black px-4 py-2 rounded-[100px] w-[100px] h-[40px] flex justify-center items-center disabled:opacity-20 hover:disabled:scale-100"
      >
        {isBuyingSubscription ? 'Processing...' : 'Subscribe'}
      </button>
    </li>
  );
}
