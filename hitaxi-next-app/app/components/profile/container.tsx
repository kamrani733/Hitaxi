'use client';

import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/side-nav';
import ImageSection from '@/app/components/profile/image-section';
import SettingItem from '@/app/components/profile/setting-item';

// icon
import LogOutProfileIcon from '@/public/svg/setting/profile-logout.svg';

import { settingOptions, extraDriverOptions } from '@/app/core/constants/setting-options';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import LogoutModal from '@/app/components/common/modal/logout-modal';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { Spinner } from '@heroui/react';
import { getItem } from '@/app/core/utils/storage.service';
import { isValidString, isValidUrl } from '@/app/config/validation';
import LogOut from '@/app/core/utils/LogOut';
import { useTranslation } from 'react-i18next';

export default function Container() {
  const router = useRouter();
  const { User, isLoading, isError, error } = useGetUser();
  const [openMobileModal, setOpenMobileModal] = useState<boolean>(false);
  const [fullName, setFullName] = useState<string>('');
  const [mail, setMail] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [profileImageUrl, setProfileImageUrl] = useState<string>('');
  const [notificationStatus, setNotificationStatus] = useState('');
  const { t } = useTranslation('profile');

  useEffect(() => {
    if (!isLoading && User) {
      setFullName(isValidString(User.fullName) ? User.fullName : 'Not Provided');
      setMail(User.email);
      setPhoneNumber(User.phoneNumber ? User.phoneNumber : '');

      const isValidProfileImageUrl = isValidUrl(User.profileImageUrl || '');
      setProfileImageUrl(isValidProfileImageUrl ? User.profileImageUrl : '');
    }
  }, [isLoading, User]);

  const handleLogout = async () => {
    LogOut();
    router.push('login');
  };

  if (isError) {
    if (error?.message.includes('401')) {
      router.push('/login');
    }
  }

  return (
    <div className="mb-[90px]">
      <Navbar title={t('Profile')} hasChildNode={false} moreOptionEnable />
      <div className="flex flex-col gap-[20px]">
        {isLoading ? (
          <Spinner className="h-[200px]" />
        ) : (
          <ImageSection
            type="Profile"
            fullName={fullName ? fullName : ''}
            phoneNumber={phoneNumber ? phoneNumber : 'not found'}
            imageAddress={profileImageUrl && profileImageUrl}
          />
        )}
        <span className="w-full h-0 border border-dark3 block rounded-full"></span>
        <div className="flex flex-col gap-[20px]">
          {settingOptions.map((item, index) =>
            item.type === 'logout' ? (
              <SettingItem key={index} OptionObj={item} onClick={() => handleLogout()} />
            ) : index == 1 && getItem('isDriver') ? (
              <>
                {extraDriverOptions.map((item, index) => (
                  <SettingItem key={index} OptionObj={item} />
                ))}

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
