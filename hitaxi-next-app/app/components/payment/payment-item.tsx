import { StripeProduct } from '@/app/core/types/Stripe.type';
import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function PaymentItem({ product }: { product: StripeProduct }) {
  const [isBuying, setIsBuying] = useState<boolean>();

  const handleBuySubscription = () => {
    setIsBuying(true);
    setTimeout(() => {
      toast('Sorry Payment Is not Available Yet');
      setIsBuying(false);
    }, 1000);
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
        onClick={handleBuySubscription}
        disabled={isBuying}
        className="bg-primary hover:scale-105 transition-all text-[15px] font-semibold text-black px-4 py-2 rounded-[100px] w-[100px] h-[40px] flex justify-center items-center disabled:opacity-20 hover:disabled:scale-100"
      >
        {isBuying ? 'Processing...' : 'Subscribe'}
      </button>
    </li>
  );
}
