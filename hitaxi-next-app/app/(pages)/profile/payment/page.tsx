import Navbar from '@/app/components/layout/navbar';
import Image from 'next/image';

// icon:
import GoogleIcon from '@/public/svg/payment/google.svg';
import AppleIcon from '@/public/svg/payment/apple.svg';
import PaypalIcon from '@/public/svg/payment/paypal.svg';
import MasterIcon from '@/public/svg/payment/master-card.svg';

const jj = [
  {
    title: '',
    status: true,
    img: GoogleIcon,
  },
  {
    title: '',
    status: true,
    img: AppleIcon,
  },
  {
    title: '',
    status: true,
    img: PaypalIcon,
  },
  {
    title: '',
    status: true,
    img: MasterIcon,
  },
];

const Item = () => {
  return (
    <div className="w-full h-[80px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] flex px-[20px] py-[18px] justify-between items-center">
      <div className="flex items-center gap-[12px]">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M30.0014 16.3114C30.0014 15.1603 29.9061 14.3203 29.6998 13.4492H16.2871V18.6447H24.1601C24.0014 19.9359 23.1442 21.8803 21.2394 23.1869L21.2127 23.3609L25.4536 26.5805L25.7474 26.6092C28.4458 24.167 30.0014 20.5736 30.0014 16.3114Z"
            fill="#4285F4"
          />
          <path
            d="M16.2853 29.9998C20.1424 29.9998 23.3804 28.7553 25.7456 26.6086L21.2377 23.1863C20.0313 24.0108 18.4123 24.5863 16.2853 24.5863C12.5076 24.5863 9.30128 22.1441 8.15832 18.7686L7.99078 18.7825L3.58111 22.127L3.52344 22.2841C5.87261 26.8574 10.698 29.9998 16.2853 29.9998Z"
            fill="#34A853"
          />
          <path
            d="M8.16061 18.769C7.85903 17.8979 7.6845 16.9645 7.6845 16.0001C7.6845 15.0356 7.85903 14.1023 8.14475 13.2312L8.13676 13.0456L3.67181 9.64746L3.52572 9.71556C2.55751 11.6134 2.00195 13.7445 2.00195 16.0001C2.00195 18.2556 2.55751 20.3867 3.52572 22.2845L8.16061 18.769Z"
            fill="#FBBC05"
          />
          <path
            d="M16.2854 7.4133C18.9679 7.4133 20.7774 8.54885 21.8092 9.4978L25.8409 5.64C23.3648 3.38445 20.1425 2 16.2854 2C10.698 2 5.87262 5.1422 3.52344 9.71549L8.14247 13.2311C9.30131 9.85555 12.5076 7.4133 16.2854 7.4133Z"
            fill="#EB4335"
          />
        </svg>

        <h1 className="text-[18px]">Payment</h1>
      </div>

      <span className="text-[#FEBB1B] font-[700] text-[17px]">connected</span>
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
      <Item />
    </div>
  );
}
