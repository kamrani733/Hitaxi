import { SettingNotificationItem } from '@/app/components/items/setting-notification-item';
import Navbar from '@/app/components/layout/navbar';

import Data from '@/app/config/mock/settingNotifications.json';

export default function page() {
  return (
    <>
      <Navbar title="Notification" titleClassName="mt-1" hasChildNode />
      <div className="flex flex-col gap-[40px] mt-[24px]">
        {Data.map((item) => (
          <SettingNotificationItem
            key={item.id}
            initialState={item.status}
            title={item.title}
          />
        ))}
      </div>
    </>
  );
}
