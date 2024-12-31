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
        )}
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
