'use client';

import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/taxi-booking/payment-method/container';

export default function Page() {
  return (
    <div className="flex flex-col gap-[24px] px-5 mb-5">
      <Navbar title="Payment Methods" titleClassName="mt-1" hasChildNode />
      <span>Select the payment method you want to use.</span>
      <Container />
    </div>
  );
}
