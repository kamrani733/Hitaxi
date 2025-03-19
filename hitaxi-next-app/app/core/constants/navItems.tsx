import HomeIcon from '@/public/svg/navbar/home.svg';
import SelectHomeIcon from '@/public/svg/navbar/select-home.svg';
import InboxIcon from '@/public/svg/navbar/inbox.svg';
import SelectInboxIcon from '@/public/svg/navbar/select-inbox.svg';
import ProfileIcon from '@/public/svg/navbar/profile.svg';
import SelectProfileIcon from '@/public/svg/navbar/select-profile.svg';
import WalletIcon from '@/public/svg/navbar/wallet.svg';
import SelectWalletIcon from '@/public/svg/navbar/select-wallet.svg';
import BookingIcon from '@/public/svg/navbar/booking.svg';
import SelectBookingIcon from '@/public/svg/navbar/select-booking.svg';

export const NAV_ITEMS_User = [
  { name: 'Home', Icon: HomeIcon, SelectIcon: SelectHomeIcon, path: '/home' },
  {
    name: 'Booking',
    Icon: BookingIcon,
    SelectIcon: SelectBookingIcon,
    path: '/booking',
  },
  {
    name: 'Inbox',
    Icon: InboxIcon,
    SelectIcon: SelectInboxIcon,
    path: '/general-chat',
    selected: 'chat',
  },
  {
    name: 'Wallet',
    Icon: WalletIcon,
    SelectIcon: SelectWalletIcon,
    path: '/wallet',
  },
  {
    name: 'Profile',
    Icon: ProfileIcon,
    SelectIcon: SelectProfileIcon,
    path: '/profile',
  },
];

export const NAV_ITEMS_Driver = [
  { name: 'Home', Icon: HomeIcon, SelectIcon: SelectHomeIcon, path: '/driver-home' },
  {
    name: 'Qusets',
    Icon: BookingIcon,
    SelectIcon: SelectBookingIcon,
    path: '/quests',
  },
  {
    name: 'Inbox',
    Icon: InboxIcon,
    SelectIcon: SelectInboxIcon,
    path: '/general-chat',
    selected: 'chat',
  },
  {
    name: 'Wallet',
    Icon: WalletIcon,
    SelectIcon: SelectWalletIcon,
    path: '/wallet',
  },
  {
    name: 'Profile',
    Icon: ProfileIcon,
    SelectIcon: SelectProfileIcon,
    path: '/profile',
  },
];
