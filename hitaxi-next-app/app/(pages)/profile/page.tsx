'use client';

import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/SideNav';
import ImageSection from '@/app/components/profile/ImageSection';
import SettingItem from '@/app/components/profile/SettingItem';

//icon
import LogOutProfileIcon from '@/public/svg/setting/profile-logout.svg';

//data:
import { settingOptions } from '@/app/common/constants';
import { useAuth } from '@/app/hooks/AuthProvider';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import LogoutModal from '@/app/components/modals/LogoutModal';
import { useGetUser } from '@/app/hooks/useUser';
import { Spinner } from '@nextui-org/react';
import { removeItem } from '@/app/services/common/storage.service';

export default function Page() {
  const router = useRouter();
  const { logout } = useAuth();
  const { User, isLoading, isError, error } = useGetUser();
  const [openMobileModal, setOpenMobileModal] = useState<boolean>(false);
  const [fullName, setFullName] = useState<string>('');
  const [mail, setMail] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [profileImageUrl, setProfileImageUrl] = useState<string>('');

  // Update states after User is loaded
  useEffect(() => {
    if (!isLoading && User) {
      setFullName(User.fullName || '');
      setMail(User.email || '');
      setPhoneNumber(User.phoneNumber || '');
      setProfileImageUrl(User.profileImageUrl || '');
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

  if (isError) {
    if (error?.message.includes('401')) {
      router.push('/login');
    }

    return (
      <div className="text-center mt-10">
        <p>Error loading user data. Please try again later.</p>
      </div>
    );
  }
  return (
    <div className="mb-[90px]">
      <Navbar title="Profile" hasChildNode={false} moreOptionEnable />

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
