import GoogleIcon from '@/public/svg/payment/google.svg';
import AppleIcon from '@/public/svg/payment/apple.svg';
import PaypalIcon from '@/public/svg/payment/paypal.svg';
import MasterIcon from '@/public/svg/payment/master-card.svg';

export const PaymentOptions = [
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
