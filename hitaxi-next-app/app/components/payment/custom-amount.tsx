'use client';

import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useBuyCustomAmount } from '@/app/core/services/hooks/stripe/useCustomPayment';
import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function CustomAmount() {
  const { mutate: buyCustomAmount, isPending: isBuyingCustom } = useBuyCustomAmount();
  const { User, isLoading: isUserLoading } = useGetUser();
  const [customAmount, setCustomAmount] = useState('');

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

  return (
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
  );
}
