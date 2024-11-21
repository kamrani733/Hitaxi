'use client';

import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/SideNav';
import ImageSection from '@/app/components/profile/ImageSection';
import SettingItem from '@/app/components/profile/SettingItem';

//data:
import { settingOptions } from '@/app/common/constants';
import { useAuth } from '@/app/hooks/AuthProvider';
import { useRouter } from 'next/navigation';
import SwipeDownDrawer from '@/app/components/modals/SwipeDownDrawer';
import { useState } from 'react';

export default function Page() {
  const router = useRouter();
  const { logout } = useAuth();

  const [openMobileModal, setOpenMobileModal] = useState(true);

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
        </div>
      </div>
      <div className="flex justify-center">
        <SideNav />
      </div>
      <SwipeDownDrawer
        open={openMobileModal}
        setOpen={setOpenMobileModal}
        height={600}
      >
        <div className="max-h-[650px] overflow-y-scroll overflow-x-hidden scrollbar-hide">
          <div className="w-full h-fit mb-[58px] rounded-[16px] flex flex-col items-center gap-[24px]">
            <h1 className="text-error text-[24px] font-[700]">Logout</h1>
            <span className="w-full h-0 border border-dark3 block rounded-full"></span>
            <h2 className="text-white text-[20px] font-[700] text-center">
              Are you sure you want to log out?
            </h2>
            <div className="flex gap-[12px] justify-center w-full max-w-[380px]">
              <button className="bg-dark3 h-[58px] w-1/2 rounded-[100px] text-white">
                Cancel
              </button>
              <button className="bg-primary h-[58px] w-1/2 rounded-[100px] text-dark3">
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      </SwipeDownDrawer>
    </div>
  );
}
