export const genderOptions = [
  {
    value: 'male',
    label: 'Male',
  },
  {
    value: 'female',
    label: 'Female',
  },
  {
    value: 'other',
    label: 'Other',
  },
];

export const settingOptions = [
  {
    label: 'Edit Profile',
    icon: 'profile-edit.svg',
    href: '/profile/edit',
  },
  { label: 'Address', icon: 'profile-address.svg', href: '/address' },
  {
    label: 'Notification',
    icon: 'profile-notification.svg',
    href: '/profile/notification',
  },
  {
    label: 'Payment',
    icon: 'profile-payment.svg',
    href: '/profile/payment',
  },
  { label: 'Security', icon: 'profile-security.svg' },
  { label: 'Language', icon: 'profile-language.svg', type: 'select' },
  { label: 'Dark Mode', icon: 'profile-dark.svg', type: 'toggle' },
  { label: 'Privacy Policy', icon: 'profile-privacy.svg' },
  {
    label: 'Help Center',
    icon: 'profile-help.svg',
    href: '/help-center',
  },
  { label: 'Invite Friends', icon: 'profile-invite.svg' },
  {
    label: 'Logout',
    icon: 'profile-logout.svg',
    hideArrowIcon: true,
    type: 'logout',
  },
];
