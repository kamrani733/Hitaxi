import Navbar from '@/app/components/layout/navbar';

// icon:
import GoogleIcon from '@/public/svg/payment/google.svg';
import AppleIcon from '@/public/svg/payment/apple.svg';
import PaypalIcon from '@/public/svg/payment/paypal.svg';
import MasterIcon from '@/public/svg/payment/master-card.svg';
import { ReactElement } from 'react';

const data = [
  {
    title: 'PayPal',
    status: true,
    img: <PaypalIcon />,
  },
  {
    title: 'Google Pay',
    status: true,
    img: <GoogleIcon />,
  },
  {
    title: 'Apple Pay',
    status: true,
    img: <AppleIcon className="dark:fill-white fill-black" />,
  },
  {
    title: '•••• •••• •••• •••• 4679',
    status: true,
    img: <MasterIcon />,
  },
];

const Item = ({
  title,
  status,
  img,
}: {
  title: string;
  status: boolean;
  img: ReactElement;
}) => {
  return (
    <div className="w-full h-[80px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] flex px-[20px] py-[18px] justify-between items-center">
      <div className="flex items-center gap-[12px]">
        {img}

        <h1 className="text-[18px]">{title}</h1>
      </div>

      <span className="text-[#FEBB1B] font-[700] text-[17px]">
        {status ? 'connected' : 'not connected'}
      </span>
    </div>
  );
};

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
        {data.map((item, index) => (
          <Item
            title={item.title}
            status={item.status}
            img={item.img}
            key={index}
          />
        ))}
      </div>

      <button className="bg-[#FEBB1B] w-full mt-[100px] h-[58px] flex justify-center items-center text-[#35383F] cursor-pointer hover:scale-[1.01] transition-all rounded-[100px] font-[700] shadow-custom">
        Add New Card
      </button>
    </div>
  );
}
