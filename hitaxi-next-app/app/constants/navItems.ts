// src/constants/navItems.ts
import {
  faWallet,
  faHouse,
  faCommentDots,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { IoIosPaper } from 'react-icons/io';

export const NAV_ITEMS = [
  { name: 'Home', icon: faHouse, path: '/home' },
  { name: 'Booking', icon: IoIosPaper, path: '/booking' },
  { name: 'Inbox', icon: faCommentDots, path: '/messages' },
  { name: 'Wallet', icon: faWallet, path: '/wallet' },
  { name: 'Profile', icon: faUser, path: '/profile' },
];
