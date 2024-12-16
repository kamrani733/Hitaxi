import BikeIcon from '@/public/svg/car/bike.svg';
import PremiumIcon from '@/public/svg/car/premium.svg';
import StandardIcon from '@/public/svg/car/standard.svg';

export const SelectCarOptions = [
  {
    title: 'Bike',
    nearbies: 7,
    img: <BikeIcon />,
    value: '$10.00',
  },
  {
    title: 'Standard',
    nearbies: 9,
    img: <PremiumIcon />,
    value: '$20.00',
  },
  {
    title: 'Premium',
    nearbies: 4,
    img: <StandardIcon />,
    value: '$30.00',
  },
];
