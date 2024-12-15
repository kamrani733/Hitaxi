import Container from '@/app/components/add-promo/container';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import Navbar from '@/app/components/layout/navbar';

export default function page() {
  return (
    <div className="flex flex-col gap-[24px] px-5 mb-5">
      <Navbar title="Add Promo" titleClassName="mt-1" hasChildNode />
      <Container />
      <CustomBT title="Apply Promo" />
    </div>
  );
}
