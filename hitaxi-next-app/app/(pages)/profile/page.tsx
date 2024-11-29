'use client';

import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/side-nav';
import ImageSection from '@/app/components/profile/image-section';
import SettingItem from '@/app/components/profile/setting-item';

//icon
import LogOutProfileIcon from '@/public/svg/setting/profile-logout.svg';

//data:
import { settingOptions } from '@/app/core/constants/setting-options';
import { useAuth } from '@/app/hooks/AuthProvider';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import LogoutModal from '@/app/components/common/modal/logout-modal';

export default function Page() {
  const router = useRouter();
  const { logout } = useAuth();

  const [openMobileModal, setOpenMobileModal] = useState<boolean>(false);

  const handleLogout = () => {
    logout().then(() => {
      router.push('/login');
    });
  };

  return (
    <div className="mb-[90px]">
      <Navbar title="Profile" hasChildNode={false} moreOptionEnable />
      <div className="flex flex-col gap-[20px]">
        <ImageSection
          fullName="Andrew Ainsley"
          phoneNumber="+1 111 467 378 399"
          imageAddress="/img/profile-image.png"
        />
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
