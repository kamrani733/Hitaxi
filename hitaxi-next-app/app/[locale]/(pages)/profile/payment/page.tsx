import Navbar from '@/app/components/layout/navbar';
import { PaymentOptions } from '@/app/core/constants/payment-options';
import CustomBT from '@/app/components/common/Button/custom-BT';
import { PaymentCard } from '@/app/components/items/payment-card-item';

export default function page() {
  return (
    <div>
      <Navbar
        title="Payment"
        titleClassName="mt-1"
        hasChildNode
        moreOptionEnable
      />
      <div className="flex flex-col gap-[24px] mt-[22px]">
        {PaymentOptions.map((item, index) => (
          <PaymentCard
            title={item.title}
            status={item.status}
            img={item.img}
            key={index}
          />
        ))}
      </div>

      <CustomBT title="Add New Card" link="/profile/payment/new-card" />
    </div>
  );
}
