'use client';

import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/side-nav';
import ImageSection from '@/app/components/profile/image-section';
import SettingItem from '@/app/components/profile/setting-item';

// icon
import LogOutProfileIcon from '@/public/svg/setting/profile-logout.svg';
import VehicleIcon from '@/public/svg/vehicle/car.svg';

import { settingOptions } from '@/app/core/constants/setting-options';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import LogoutModal from '@/app/components/common/modal/logout-modal';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { Spinner } from '@nextui-org/react';
import { getItem, removeItem } from '@/app/core/utils/storage.service';
import { isValidDate, isValidEmail, isValidPhoneNumber, isValidString, isValidUrl } from '@/app/config/validation';
import { NotificationRequest } from '@/app/core/types/notification-setting-options.type';
import { sendNotification } from '@/app/core/services/api/notification/notification-api';
import LogOut from '@/app/core/utils/LogOut';
// import { useTranslations } from 'next-intl';

export default function Container() {
  const router = useRouter();
  const { User, isLoading, isError, error } = useGetUser();
  const [openMobileModal, setOpenMobileModal] = useState<boolean>(false);
  const [fullName, setFullName] = useState<string>('');
  const [mail, setMail] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [profileImageUrl, setProfileImageUrl] = useState<string>('');
  const [notificationStatus, setNotificationStatus] = useState('');

  const handleSendNotification = async () => {
    if (User) {
      console.log('User form first page', User);
      const requestData: NotificationRequest = {
        endpoint: User.notifKey.url,
        p256dh: User.notifKey.p256dh,
        auth: User.notifKey.auth,
        payload: {
          title: 'HiTaxi', // Required field
          body: 'Welcome to HiTaxi!', // Required field
          icon: '/img/favicon.png', // Required field
          badge: '/img/favicon.png', // Required field
          clickAction: '/path/to/action', // Required field
        },
      };

      try {
        const result = await sendNotification(requestData);
        setNotificationStatus('Notification sent successfully.');
        console.log('Notification sent:', result);
      } catch (error) {
        console.error('Error sending notification:', error);
        setNotificationStatus('Error: ' + error);
      }
    }
  };

  useEffect(() => {
    handleSendNotification(); // Automatically trigger the notification when the page renders.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency

  useEffect(() => {
    console.log('Here at use effect', User, isLoading);
    if (!isLoading && User) {
      console.log('User:', User, User.fullName);
      // Validate and set fields
      setFullName(isValidString(User.fullName) ? User.fullName : 'Not Provided');
      setMail(User.email);
      setPhoneNumber(isValidPhoneNumber(User.phoneNumber) ? User.phoneNumber : 'Invalid Number');

      // Profile image URL fallback
      const isValidProfileImageUrl = isValidUrl(User.profileImageUrl || '');
      setProfileImageUrl(isValidProfileImageUrl ? User.profileImageUrl : '/img/profile-image.png');
    }
  }, [isLoading, User]);

  const handleLogout = async () => {
    LogOut();
    router.push('login');
  };

  // const t = useTranslations('profilePage');

  if (isError) {
    if (error?.message.includes('401')) {
      router.push('/login');
    }
  }

  return (
    <div className="mb-[90px]">
      <Navbar title={/* t('profile') */ 'Profile'} hasChildNode={false} moreOptionEnable />
      <div className="flex flex-col gap-[20px]">
        {isLoading ? (
          <Spinner className="h-[200px]" />
        ) : (
          <ImageSection
            fullName={fullName ? fullName : 'not found'}
            phoneNumber={phoneNumber ? phoneNumber : 'not found'}
            imageAddress={profileImageUrl ? profileImageUrl : '/img/profile-image.png'}
          />
        )}{' '}
        <span className="w-full h-0 border border-dark3 block rounded-full"></span>
        <div className="flex flex-col gap-[20px]">
          {settingOptions.map((item, index) =>
            item.type === 'logout' ? (
              <SettingItem key={index} OptionObj={item} onClick={() => handleLogout()} />
            ) : index == 1 && getItem('isDriver') ? (
              <>
                <SettingItem
                  key={index + 100}
                  OptionObj={{
                    label: 'My Vehicles',
                    icon: <VehicleIcon className="dark:stroke-white stroke-black mr-1" />,
                    hideArrowIcon: true,
                    href: '/profile/vehicle',
                  }}
                />
                <SettingItem key={index} OptionObj={item} />
              </>
            ) : (
              <SettingItem key={index} OptionObj={item} />
            )
          )}
          <SettingItem
            key={'logout__'}
            onClick={() => {
              setOpenMobileModal(!openMobileModal);
            }}
            OptionObj={{
              label: 'Logout',
              icon: <LogOutProfileIcon />,
              hideArrowIcon: true,
              type: 'logout',
            }}
          />
        </div>
      </div>
      <div className="flex justify-center">
        <SideNav />
      </div>

      <LogoutModal
        openMobileModal={openMobileModal}
        setOpenMobileModal={setOpenMobileModal}
        handleLogout={handleLogout}
      />
    </div>
  );
}
