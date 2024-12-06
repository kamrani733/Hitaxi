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
import { useState } from 'react';
import LogoutModal from '@/app/components/modals/LogoutModal';
import { useGetUser } from '@/app/hooks/useUser';
import { Spinner } from '@nextui-org/react';

export default function Page() {
  const router = useRouter();
  const { logout } = useAuth();

  const [openMobileModal, setOpenMobileModal] = useState<boolean>(false);

  const handleLogout = () => {
    logout().then(() => {
      router.push('/login');
    });
  };

  const { User, isLoading } = useGetUser();

  return (
    <div className="mb-[90px]">
      <Navbar title="Profile" hasChildNode={false} moreOptionEnable />

      <div className="flex flex-col gap-[20px]">
        {isLoading ? (
          <Spinner className="h-[200px]" />
        ) : (
          <ImageSection
            fullName={User.fullName ? User.fullName : 'not found'}
            phoneNumber={User.phoneNumber ? User.phoneNumber : 'not found'}
            imageAddress={
              User.profileImageUrl
                ? User.profileImageUrl
                : '/img/profile-image.png'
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
