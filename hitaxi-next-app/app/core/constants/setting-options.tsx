// icons:
import EditProfileIcon from '@/public/svg/setting/profile-edit.svg';
import AddressProfileIcon from '@/public/svg/setting/profile-address.svg';
import NotificationProfileIcon from '@/public/svg/setting/profile-notification.svg';
import PaymentProfileIcon from '@/public/svg/setting/profile-payment.svg';
import SecurityProfileIcon from '@/public/svg/setting/profile-security.svg';
import LanguageProfileIcon from '@/public/svg/setting/profile-language.svg';
import DarkProfileIcon from '@/public/svg/setting/profile-dark.svg';
import PrivacyProfileIcon from '@/public/svg/setting/profile-privacy.svg';
import HelpProfileIcon from '@/public/svg/setting/profile-help.svg';
import InviteProfileIcon from '@/public/svg/setting/profile-invite.svg';

const iconsClassNames = 'dark:stroke-white stroke-black';

export const settingOptions = [
  {
    label: 'Edit Profile',
    icon: <EditProfileIcon className={iconsClassNames} />,
    href: '/profile/edit',
  },
  {
    label: 'Address',
    icon: <AddressProfileIcon className={iconsClassNames} />,
    href: '/profile/address',
  },
  {
    label: 'Notification',
    icon: <NotificationProfileIcon className={iconsClassNames} />,
    href: '/profile/notification',
  },
  {
    label: 'Reset Password',
    icon: <SecurityProfileIcon className={iconsClassNames} />,
    href: '/reset-password',
  },
  {
    label: 'Payment',
    icon: <PaymentProfileIcon className={iconsClassNames} />,
    href: '/profile/payment',
  },
  {
    label: 'Security',
    icon: <SecurityProfileIcon className={iconsClassNames} />,
    href: '/profile/security',
  },
  {
    label: 'Language',
    icon: <LanguageProfileIcon className={iconsClassNames} />,
    href: '/profile/language',
    type: 'select',
  },
  {
    label: 'Dark Mode',
    icon: <DarkProfileIcon className={iconsClassNames} />,
    type: 'toggle',
  },
  {
    label: 'Privacy Policy',
    icon: <PrivacyProfileIcon className={iconsClassNames} />,
    href: '/profile/privacy-policy',
  },

  {
    label: 'Help Center',
    icon: <HelpProfileIcon className={iconsClassNames} />,
    href: '/help-center',
  },
  {
    label: 'Invite Friends',
    icon: <InviteProfileIcon className={iconsClassNames} />,
    type: 'invite',
    // href: '/profile/invite-friend',
  },
];
export const DriversettingOptions = [
  {
    label: 'Edit Profile',
    icon: <EditProfileIcon className={iconsClassNames} />,
    href: '/profile/edit',
  },
  {
    label: 'My Vehicle',
    icon: <EditProfileIcon className={iconsClassNames} />,
    href: '/profile/ehicle',
  },
  {
    label: 'Notification',
    icon: <NotificationProfileIcon className={iconsClassNames} />,
    href: '/profile/notification',
  },
  {
    label: 'Payment',
    icon: <PaymentProfileIcon className={iconsClassNames} />,
    href: '/profile/payment',
  },
  {
    label: 'Security',
    icon: <SecurityProfileIcon className={iconsClassNames} />,
    href: '/profile/security',
  },
  {
    label: 'Language',
    icon: <LanguageProfileIcon className={iconsClassNames} />,
    href: '/profile/language',
    type: 'select',
  },
  {
    label: 'Dark Mode',
    icon: <DarkProfileIcon className={iconsClassNames} />,
    type: 'toggle',
  },
  {
    label: 'Privacy Policy',
    icon: <PrivacyProfileIcon className={iconsClassNames} />,
    href: '/profile/privacy-policy',
  },

  {
    label: 'Help Center',
    icon: <HelpProfileIcon className={iconsClassNames} />,
    href: '/help-center',
  },
  {
    label: 'Invite Friends',
    icon: <InviteProfileIcon className={iconsClassNames} />,
    href: '/profile/invite-friend',
  },
];
