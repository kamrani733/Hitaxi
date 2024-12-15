import CustomBT from '@/app/components/common/Button/Custom-BT';
import PromoCodeInput from '@/app/components/forms/promo-code-input';
import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/select-car/container';

export default function page() {
  return (
    <div className="flex flex-col gap-[24px] px-5 mb-5">
      <Navbar title="Select Car" titleClassName="mt-1" hasChildNode />
      <p>Select the vehicle category you want to ride.</p>
      <Container />
      <CustomBT title="Continue" />
    </div>
  );
}
