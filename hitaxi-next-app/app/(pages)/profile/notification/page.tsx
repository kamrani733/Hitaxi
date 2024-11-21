<<<<<<< HEAD
import Navbar from '@/app/components/layout/navbar';
import NotificationToggle from '@/app/components/profile/NotificationToggle';
import Data from '@/app/data/settingNotifications.json';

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
=======
import notificationsData from '@/app/data/notifications.json';

// icons:
import DiscountIcon from '@/public/svg/discount-notif.svg';
import WalletIcon from '@/public/svg/wallet-notif.svg';
import LocationIcon from '@/public/svg/location-notif.svg';
import CreditCardIcon from '@/public/svg/credit-card-notif.svg';
import MoneyIcon from '@/public/svg/money-notif.svg';

export default function Notifications() {
  function checkDateStatus(apiDate: string) {
    const dateFromApi = new Date(apiDate);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    const apiDateNormalized = new Date(dateFromApi);
    apiDateNormalized.setHours(0, 0, 0, 0);

    switch (apiDateNormalized.getTime()) {
      case today.getTime():
        return 'Today';
      case yesterday.getTime():
        return 'Yesterday';
      default:
        return new Intl.DateTimeFormat('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }).format(dateFromApi);
    }
  }
  function renderIcon(icon: string) {
    switch (icon) {
      case 'discount':
        return <DiscountIcon />;
      case 'wallet':
        return <WalletIcon />;
      case 'location':
        return <LocationIcon />;
      case 'credit-card':
        return <CreditCardIcon />;
      case 'money':
        return <MoneyIcon />;
      default:
        return null;
    }
  }

  return (
    <div className="flex flex-col gap-[24px] pt-[20px]">
      {notificationsData.map((items, index) => (
        <div className="flex flex-col gap-[24px]" key={index}>
          <h2 className="text-[18px]">{checkDateStatus(items.time)}</h2>
          {items.data.map((data) => (
            <div
              className="text-sml w-full h-[100px] bg-[#1F222A] rounded-[16px] flex items-center gap-[20px] p-[16px]"
              key={data.id}
            >
              <div className="bg-gradient-to-r from-[#FEBB1B] to-[#b88c26] min-w-[58px] min-h-[58px] rounded-full flex justify-center items-center">
                {renderIcon(data.icon)}
              </div>

              <div className="flex flex-col max-w-[400px] min-w-0">
                <h3 className="text-[16px] font-bold max-x-360:text-[14px] overflow-hidden text-ellipsis whitespace-nowrap w-full">
                  {data.title}
                </h3>
                <p className="text-[12px] font-light max-x-360:text-[10px] text-[#E0E0E0] overflow-hidden  w-full">
                  {data.describe}
                </p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
>>>>>>> 93496de5a820f4b9284b82924148adb667c5050e
}
