'use client';

import Item from './item';
import useGetSettingNotification from '@/app/core/services/hooks/notification/useGetSettingNotification';
import { Spinner } from '@heroui/react';
import CustomBT from '../../common/Button/Custom-BT';
import { useEffect, useMemo, useRef, useState } from 'react';
import { NotificationSettingOptionType } from '@/app/core/types/notification-setting-options.type';
import { useEditNotificationSetting } from '@/app/core/services/hooks/notification/useEditNotificationSetting';
import { miniApp, initDataUser } from '@telegram-apps/sdk-react';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useEditProfile } from '@/app/core/services/hooks/profile/useEditProfile';
import { useTranslation } from 'react-i18next';

export default function Container() {
  const { Options, isLoading } = useGetSettingNotification();
  const { mutate: editNotificationSetting } = useEditNotificationSetting();
  const { mutate: editProfile } = useEditProfile();
  const { User } = useGetUser();
  const { t } = useTranslation('profile');

  const [ChangableData, setChangableData] = useState<NotificationSettingOptionType[]>();
  const [ShowSave, setShowSave] = useState<boolean>(false);

  const Data = useMemo(() => {
    if (!Options?.data) return [];
    return [
      {
        id: Options.data.id,
        title: t('General Notification'),
        status: Options.data.isGeneralNotificationOn,
      },
      {
        id: Options.data.id,
        title: t('Special Offers'),
        status: Options.data.isSpecialOffersOn,
      },
      {
        id: Options.data.id,
        title: t('Promo & Discount'),
        status: Options.data.isPromosAndDiscountsOn,
      },
      {
        id: Options.data.id,
        title: t('Payments'),
        status: Options.data.isPaymentOn,
      },
      {
        id: Options.data.id,
        title: t('Cashback'),
        status: Options.data.isCashbackOn,
      },
      {
        id: Options.data.id,
        title: t('App Updates'),
        status: Options.data.isAppUpdateOn,
      },
      {
        id: Options.data.id,
        title: t('New Service Available'),
        status: Options.data.isNewServiceAvailableOn,
      },
      {
        id: Options.data.id,
        title: t('New Tips Available'),
        status: Options.data.isNewTipsAvailableOn,
      },
    ];
  }, [Options, t]);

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

    const chatId = initDataUser()?.id;
    chatId && editProfile({ email: User.email, chatId: chatId.toString() });

    editNotificationSetting(StatusData);
  };

  return (
    <>
      {miniApp.isSupported() ? (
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
            <CustomBT title={t('Save Changes')} onclick={saveChangeHandler} />
          </div>
        </>
      ) : (
        <h1 className="text-[20px] text-center mt-20">Please use Telegram For Notification Features</h1>
      )}
    </>
  );
}
