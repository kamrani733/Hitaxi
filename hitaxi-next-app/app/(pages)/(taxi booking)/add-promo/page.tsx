import AddPromoCards from '@/app/components/add-promo/add-promo-cards';
import Navbar from '@/app/components/layout/navbar';
export default function Page() {
  return (
    <div className="flex flex-col gap-[24px] px-5 mb-5">
      <Navbar title="Add Promo" titleClassName="mt-1" hasChildNode />
      <AddPromoCards />
    </div>
  );
}
