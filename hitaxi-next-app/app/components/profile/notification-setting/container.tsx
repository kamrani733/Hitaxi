'use client';

import Item from './item';
import useGetSettingNotification from '@/app/core/services/hooks/notification/useGetSettingNotification';
import { Spinner } from '@nextui-org/react';
import CustomBT from '../../common/Button/Custom-BT';
import { useEffect, useMemo, useRef, useState } from 'react';
import { NotificationSettingOptionType } from '@/app/core/types/notification-setting-options.type';
import { useEditNotificationSetting } from '@/app/core/services/hooks/notification/useEditNotificationSetting';
import { requestNotificationPermission } from '@/app/core/utils/requestNotificationPermission';
import { subscribeToPush } from '@/app/core/utils/subscribeToPush';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useEditNotificationKeys } from '@/app/core/services/hooks/notification/useEditNotificaitonKeys';

export default function Container() {
  const { Options, isLoading } = useGetSettingNotification();
  const { mutate } = useEditNotificationSetting();
  const { User } = useGetUser();
  const { mutate: UpdateUser } = useEditNotificationKeys();

  const [ChangableData, setChangableData] = useState<NotificationSettingOptionType[]>();
  const [ShowSave, setShowSave] = useState<boolean>(false);

  const Data = useMemo(() => {
    if (!Options?.data) return [];
    return [
      {
        id: Options.data.id,
        title: 'General Notification',
        status: Options.data.isGeneralNotificationOn,
      },
      {
        id: Options.data.id,
        title: 'Special Offers',
        status: Options.data.isSpecialOffersOn,
      },
      {
        id: Options.data.id,
        title: 'Promo & Discount',
        status: Options.data.isPromosAndDiscountsOn,
      },
      {
        id: Options.data.id,
        title: 'Payments',
        status: Options.data.isPaymentOn,
      },
      {
        id: Options.data.id,
        title: 'Cashback',
        status: Options.data.isCashbackOn,
      },
      {
        id: Options.data.id,
        title: 'App Updates',
        status: Options.data.isAppUpdateOn,
      },
      {
        id: Options.data.id,
        title: 'New Service Available',
        status: Options.data.isNewServiceAvailableOn,
      },
      {
        id: Options.data.id,
        title: 'New Tips Available',
        status: Options.data.isNewTipsAvailableOn,
      },
    ];
  }, [Options]);

  useEffect(() => {
    setChangableData(Data);
  }, [isLoading, Data]);

  const firstInit = useRef(true);
  useEffect(() => {
    if (firstInit.current) {
      firstInit.current = false;
    } else {
      if (JSON.stringify(Data) === JSON.stringify(ChangableData)) {
        setShowSave(false);
      } else {
        setShowSave(true);
      }
    }
  }, [ChangableData, Data]);

  const saveChangeHandler = () => {
    const StatusData = ChangableData && {
      isGeneralNotificationOn: ChangableData[0].status,
      isSpecialOffersOn: ChangableData[1].status,
      isPromosAndDiscountsOn: ChangableData[2].status,
      isPaymentOn: ChangableData[3].status,
      isCashbackOn: ChangableData[4].status,
      isAppUpdateOn: ChangableData[5].status,
      isNewServiceAvailableOn: ChangableData[6].status,
      isNewTipsAvailableOn: ChangableData[7].status,
    };
    mutate(StatusData);
  };

  // requesing notification permission
  useEffect(() => {
    requestNotificationPermission().then((response) => {
      if (response === 'granted') {
        subscribeToPush({ User, UpdateUser });
      }
    });
  }, [UpdateUser, User]);

  return (
    <>
      <div className="flex flex-col gap-[40px] mt-[24px]">
        {isLoading ? (
          <Spinner />
        ) : (
          ChangableData &&
          ChangableData.map((item, index) => (
            <div key={index}>
              <Item
                initialState={item.status}
                title={item.title}
                ChangableData={ChangableData}
                setChangableData={setChangableData}
              />
            </div>
          ))
        )}
      </div>
      <div className={ShowSave ? 'block animate-opacity-show' : 'hidden'}>
        <CustomBT title="Save Changes" onclick={saveChangeHandler} />
      </div>
    </>
  );
}
