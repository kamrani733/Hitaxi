'use client';
import AddPromoCards from '@/app/components/add-promo/add-promo-cards';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import Navbar from '@/app/components/layout/navbar';
import { useRouter } from 'next/navigation';
export default function Page() {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-[24px] px-5 mb-5">
      <Navbar title="Add Promo" titleClassName="mt-1" hasChildNode />
      <AddPromoCards />
    </div>
  );
}
