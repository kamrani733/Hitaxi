import Navbar from '@/app/components/layout/navbar';
import NotificationToggle from '@/app/components/profile/notification-toggle';

import Data from '@/app/config/mock/settingNotifications.json';

const Item = ({
  initialState,
  title,
}: {
  initialState: boolean | undefined;
  title: string;
}) => {
  return (
    <div className="h-[25px] w-full flex items-center justify-between">
      <h1 className="text-[18px]">{title}</h1>
      <NotificationToggle initialState={initialState} />
    </div>
  );
};

export default function page() {
  return (
    <>
      <Navbar title="Notification" titleClassName="mt-1" hasChildNode />
      <div className="flex flex-col gap-[40px] mt-[24px]">
        {Data.map((item) => (
          <Item key={item.id} initialState={item.status} title={item.title} />
        ))}
      </div>
    </>
  );
}
