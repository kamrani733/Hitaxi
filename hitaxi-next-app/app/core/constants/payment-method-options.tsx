import GoogleIcon from '@/public/svg/payment/google.svg';
import AppleIcon from '@/public/svg/payment/apple.svg';
import PaypalIcon from '@/public/svg/payment/paypal.svg';
import MasterIcon from '@/public/svg/payment/master-card.svg';
import WalletIcon from '@/public/svg/payment/wallet.svg';
import CashIcon from '@/public/svg/payment/cash.svg';
import CryptoIcon from '@/public/svg/payment/crypto.svg';

export const PaymentMethodOptions = [
  {
    title: 'My Wallet',
    status: true,
    img: <WalletIcon />,
    value: '$957,50',
  },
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
  {
    title: 'Cash Money',
    status: true,
    img: <CashIcon />,
  },
  {
    title: 'Crypto Currency',
    status: true,
    img: <CryptoIcon />,
  },
];
