'use client';

import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/side-nav';
import ImageSection from '@/app/components/profile/image-section';
import SettingItem from '@/app/components/profile/setting-item';

//icon
import LogOutProfileIcon from '@/public/svg/setting/profile-logout.svg';

//data:
import { settingOptions } from '@/app/core/constants/setting-options';
import { useAuth } from '@/app/components/providers/AuthProvider';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import LogoutModal from '@/app/components/common/modal/logout-modal';
import { useGetUser } from '@/app/hooks/useUser';
import { Spinner } from '@nextui-org/react';
import { removeItem } from '@/app/core/utils/storage.service';
import {
  isValidDate,
  isValidEmail,
  isValidPhoneNumber,
  isValidString,
  isValidUrl,
} from '@/app/config/validation';
// import { useTranslations } from 'next-intl';

export default function Page() {
  const router = useRouter();
  const { logout } = useAuth();
  const { User, isLoading, isError, error } = useGetUser();
  const [openMobileModal, setOpenMobileModal] = useState<boolean>(false);
  const [fullName, setFullName] = useState<string>('');
  const [mail, setMail] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [profileImageUrl, setProfileImageUrl] = useState<string>('');

  const [notificationStatus, setNotificationStatus] = useState('');

  const handleSendNotification = async () => {
    const requestData = {
      endpoint:
        'https://fcm.googleapis.com/fcm/send/cOIjb2wNi7c:APA91bFPUwOo1K8oAzKkokQqhFbgMV7EMXG7Ef_31OBqv96ZMMmQdi7HQCe4nqDvzufeuDB9sSUBU6DjrPASp1b4YnkbChf8-AJZHgeUVdZCopE5HwsnBJxf01kMiZPmLRb_Z_BwqHkF', // Replace with actual endpoint from user subscription
      p256dh:
        'BNUoWP6Cf3idG9vmcXMnu/rxx82KfqT6WW/UBDoSWJNT4hVFy5l+iuCJaw8wg46Fj0zTLM1opuB0+2kGk+NstlI=', // Replace with actual p256dh key
      auth: 'YM7G7zU6KiZO5ySvTFO37Q==', // Replace with actual auth key
      payload: {
        notification: {
          title: 'Test Notification Title',
          body: 'This is a test notification body',
          icon: '/path/to/icon.png',
          badge: '/path/to/badge.png',
          click_action: '/path/to/action',
        },
      },
    };

    try {
      const response = await fetch(
        'https://localhost:7217/api/notification/send',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Notification send error:', errorData);
      } else {
        setNotificationStatus('Notification sent successfully.');
      }
    } catch (error) {
      setNotificationStatus('Error: ' + error);
    }
  };

  useEffect(() => {
    if (!isLoading && User) {
      // Validate and set fields
      setFullName(
        isValidString(User.fullName) ? User.fullName : 'Not Provided'
      );
      setMail(User.email);
      setPhoneNumber(
        isValidPhoneNumber(User.phoneNumber)
          ? User.phoneNumber
          : 'Invalid Number'
      );

      // Profile image URL fallback
      const isValidProfileImageUrl = isValidUrl(User.profileImageUrl || '');
      setProfileImageUrl(
        isValidProfileImageUrl ? User.profileImageUrl : '/img/profile-image.png'
      );
    }
  }, [isLoading, User]);

  const handleLogout = async () => {
    try {
      // Log out the user
      await logout();
      // Clear the token from localStorage
      removeItem('token');
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  // const t = useTranslations('profilePage');

  if (isError) {
    if (error?.message.includes('401')) {
      router.push('/login');
    }
  }

  return (
    <div className="mb-[90px]">
      <Navbar
        title={/* t('profile') */ 'profile'}
        hasChildNode={false}
        moreOptionEnable
      />

      <div className="flex flex-col gap-[20px]">
        {isLoading ? (
          <Spinner className="h-[200px]" />
        ) : (
          <ImageSection
            fullName={fullName ? fullName : 'not found'}
            phoneNumber={phoneNumber ? phoneNumber : 'not found'}
            imageAddress={
              profileImageUrl ? profileImageUrl : '/img/profile-image.png'
            }
          />
        )}{' '}
        <div>
          <button onClick={handleSendNotification}>Send Notification</button>
          <p>{notificationStatus}</p>
        </div>
        <span className="w-full h-0 border border-dark3 block rounded-full"></span>
        <div className="flex flex-col gap-[20px]">
          {settingOptions.map((item, index) =>
            item.type === 'logout' ? (
              <SettingItem
                key={index}
                OptionObj={item}
                onClick={() => handleLogout()}
              />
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
