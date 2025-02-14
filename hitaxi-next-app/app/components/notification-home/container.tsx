'use client';

// icons:
import DiscountIcon from '@/public/svg/discount-notif.svg';
import WalletIcon from '@/public/svg/wallet-notif.svg';
import LocationIcon from '@/public/svg/location-notif.svg';
import CreditCardIcon from '@/public/svg/credit-card-notif.svg';
import MoneyIcon from '@/public/svg/money-notif.svg';

import notificationsData from '@/app/config/mock/notifications.json';

// notification checking
import { useEffect } from 'react';
import { requestNotificationPermission } from '@/app/core/utils/requestNotificationPermission';
import { subscribeToPush } from '@/app/core/utils/subscribeToPush';
import { useEditNotificationKeys } from '@/app/core/services/hooks/notification/useEditNotificaitonKeys';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';

export default function Container() {
  const { User } = useGetUser();
  const { mutate: UpdateUser } = useEditNotificationKeys();

  // requesing notification permission
  useEffect(() => {
    requestNotificationPermission().then((response) => {
      if (response === 'granted') {
        subscribeToPush({ User, UpdateUser });
      }
    });
  }, [UpdateUser, User]);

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

  const renderIcon = (icon: string) => {
    const icons: { [key: string]: JSX.Element } = {
      discount: <DiscountIcon />,
      wallet: <WalletIcon />,
      location: <LocationIcon />,
      'credit-card': <CreditCardIcon />,
      money: <MoneyIcon />,
    };

    return icons[icon] || null;
  };

  return (
    <>
      {notificationsData.map((items, index) => (
        <div className="flex flex-col gap-[24px]" key={index}>
          <h2 className="text-[18px]">{checkDateStatus(items.time)}</h2>
          {items.data.map((data) => (
            <div
              className="text-sml w-full h-[100px] dark:bg-dark2 bg-white rounded-[16px] flex items-center gap-[20px] p-[16px] shadow-customLight"
              key={data.id}
            >
              <div className="bg-gradient-to-r from-[#FEBB1B] to-[#b88c26] min-w-[58px] min-h-[58px] rounded-full flex justify-center items-center">
                {renderIcon(data.icon)}
              </div>

              <div className="flex flex-col max-w-[400px] min-w-0">
                <h3 className="text-[16px] font-bold max-x-360:text-[14px] overflow-hidden text-ellipsis whitespace-nowrap w-full">
                  {data.title}
                </h3>
                <p className="text-[12px] font-light max-x-360:text-[10px] dark:text-gray-300 text-gray-700 overflow-hidden  w-full">
                  {data.describe}
                </p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
