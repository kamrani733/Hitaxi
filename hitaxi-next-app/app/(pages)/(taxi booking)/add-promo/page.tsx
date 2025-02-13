import AddPromoCards from '@/app/components/taxi-booking/add-promo/add-promo-cards';
import Navbar from '@/app/components/layout/navbar';

export default function Page() {
  return (
    <div className="flex flex-col px-5 mb-5">
      <Navbar title="Add Promo" titleClassName="mt-1" hasChildNode />
      <AddPromoCards />
    </div>
  );
}
