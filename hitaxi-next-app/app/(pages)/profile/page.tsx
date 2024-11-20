'use client';

import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/SideNav';
import ImageSection from '@/app/components/profile/ImageSection';
import SettingItem from '@/app/components/profile/SettingItem';

//data:
import { settingOptions } from '@/app/common/constants';
import { useAuth } from '@/app/hooks/AuthProvider';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout().then(() => {
      router.push('/login');
    })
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
        <span className="w-full h-0 border border-[#35383F] block rounded-full"></span>
        <div className="flex flex-col gap-[20px]">
          {settingOptions.map((item, index) => (
            item.type === 'logout' 
              ? <SettingItem key={index} OptionObj={item} onClick={() => handleLogout()}/>  
              : <SettingItem key={index} OptionObj={item}/>
          ))}
        </div>
      </div>
      <div className="flex justify-center">
        <SideNav />
      </div>
    </div>
  );
}
