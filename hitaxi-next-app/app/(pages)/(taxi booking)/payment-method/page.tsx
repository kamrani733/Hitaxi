'use client';

import CustomBT from '@/app/components/common/Button/Custom-BT';
import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/payment-method/container';
import { setItem } from '@/app/core/utils/storage.service';
import { RootState } from '@/app/lib/store';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';

export default function Page() {
  const router = useRouter();
  const AllStore = useSelector((state: RootState) => state.TripInformations);

  const nvigateToPayment = () => {
    router.push('/searching-driver');

    // save step
    //setItem('TaxiBookingStep', { step: 'search-driver', information: AllStore });
  };

  return (
    <div className="flex flex-col gap-[24px] px-5 mb-5">
      <Navbar title="Payment Methods" titleClassName="mt-1" hasChildNode />
      <span>Select the payment method you want to use.</span>
      <Container />
      <CustomBT title="continue" onclick={nvigateToPayment} />
    </div>
  );
}
