'use client';

import CustomBT from '@/app/components/common/Button/Custom-BT';
import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/select-car/select-car-cards';
import SelectCarCards from '@/app/components/select-car/select-car-cards';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  const nvigateToPayment = () => {
    router.push('/payment-method');
  };
  return (
    <div className="flex flex-col gap-[24px] px-5 mb-5">
      <Navbar title="Select Car" titleClassName="mt-1" hasChildNode />
      <p>Select the vehicle category you want to ride.</p>
      <SelectCarCards />
      <CustomBT title="Continue" onclick={nvigateToPayment} />
    </div>
  );
}
