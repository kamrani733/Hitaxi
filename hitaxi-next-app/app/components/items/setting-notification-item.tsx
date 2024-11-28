'use client';

import { useTranslation } from 'react-i18next';
import NotificationToggle from '../profile/notification-toggle';

export const SettingNotificationItem = ({
  initialState,
  title,
}: {
  initialState: boolean | undefined;
  title: string;
}) => {
  const { t } = useTranslation();

  return (
    <div className="h-[25px] w-full flex items-center justify-between">
      <h1 className="text-[18px]">{t(title)}</h1>
      <NotificationToggle initialState={initialState} />
    </div>
  );
};
