'use client';

import { settingOptions } from '@/app/core/constants/setting-options';
import ImageSection from './image-section';
import SettingItem from './setting-item';
import LogoutModal from '../common/modal/logout-modal';
import { useAuth } from '@/app/hooks/AuthProvider';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

//icon
import LogOutProfileIcon from '@/public/svg/setting/profile-logout.svg';

export default function ItemsWrapper() {
  const router = useRouter();
  const { logout } = useAuth();

  const [openMobileModal, setOpenMobileModal] = useState<boolean>(false);

  const handleLogout = () => {
    logout().then(() => {
      router.push('/login');
    });
  };

  return (
    <>
      <div className="flex flex-col gap-[20px]">
        <ImageSection
          fullName="Andrew Ainsley"
          phoneNumber="+1 111 467 378 399"
          imageAddress="/img/profile-image.png"
        />
        <span className="w-full h-0 border border-dark3 block rounded-full"></span>
        <div className="flex flex-col gap-[20px]">
          {settingOptions.map((item, index) => (
            <SettingItem key={index} OptionObj={item} />
          ))}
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

      <LogoutModal
        openMobileModal={openMobileModal}
        setOpenMobileModal={setOpenMobileModal}
        handleLogout={handleLogout}
      />
    </>
  );
}
