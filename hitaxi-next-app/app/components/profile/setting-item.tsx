'use client';

import DynamicSvgImage from './dynamic-svg-image';
import Link from 'next/link';
import ThemeSwitch from './toggle-switch';
import { ReactElement, useContext, useEffect, useState } from 'react';
import { getUserLocale } from '@/app/core/utils/locale';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useEditProfile } from '@/app/core/services/hooks/profile/useEditProfile';
import { shareURL, miniApp } from '@telegram-apps/sdk-react';
import { TelegramContext } from '../providers/TelegramProvider';
import toast from 'react-hot-toast';

// import { useTranslations } from 'next-intl';

interface propTypes {
  OptionObj: OptionObjType;
  onClick?: () => void;
}

type OptionObjType = {
  label: string;
  icon?: ReactElement;
  href?: string;
  type?: string;
  hideArrowIcon?: boolean;
};
// declare global {
//   interface Window {
//     Telegram: any;
//   }
// }

export default function SettingItem({ OptionObj, onClick }: propTypes) {
  const [CurrLocale, setCurrLocale] = useState<string>();
  const { User } = useGetUser();
  const { mutate } = useEditProfile();

  // const t = useTranslations('profilePage');

  let SaveTimeout: any = null;
  const handleToggle = (newState: boolean) => {
    if (SaveTimeout) {
      clearTimeout(SaveTimeout);
    }

    var IsDark = false;
    if (newState) {
      localStorage.setItem('theme', 'dark');
      document.body.classList.add('dark');
      IsDark = true;
    } else {
      localStorage.setItem('theme', 'light');
      document.body.classList.remove('dark');
      IsDark = false;
    }

    SaveTimeout = setTimeout(() => {
      mutate({
        email: User.email,
        firstName: User.firstName,
        lastName: User.lastName,
        profileImageUrl: User.profileImageUrl,
        gender: User.gender,
        phoneNumber: User.phoneNumber,
        country: User.country,
        language: User.language,
        dateOfBirth: User.dateOfBirth,
        IsDarkModeOn: IsDark,
      });
    }, 1500);
  };

  const GetLocale = async () => {
    const response = await getUserLocale();
    setCurrLocale(response);
  };

  const HandleInvite = () => {
    if (miniApp.isSupported()) {
      shareURL('check this out! @HiTaxiTestBot');
    } else {
      navigator.clipboard.writeText('check this Id in Telegram ! @HiTaxiTestBot');
      toast.success('Invite Friend Text Coppied !');
    }
  };

  useEffect(() => {
    GetLocale();
  }, []);

  return (
    <div
      className={`w-full h-[25px] flex justify-between items-center pl-2 ${OptionObj.type === 'toggle' ? ' ' : ' hover:scale-[1.01] transition-all '} cursor-pointer relative`}
      onClick={OptionObj.type === 'invite' ? HandleInvite : onClick == null ? () => {} : onClick}
    >
      <div className="flex gap-[16px] w-fit items-center">
        {OptionObj.icon}
        <span className={`${OptionObj.type === 'logout' && 'text-[#F75555]'}`}>
          {/* t(OptionObj.label) */ OptionObj.label}
        </span>
      </div>

      <div className="flex gap-[16px]">
        {OptionObj.type === 'select' ? <span>{CurrLocale === 'en' ? 'English' : 'Ukrainian'}</span> : null}
        {OptionObj.type === 'toggle' ? <ThemeSwitch onToggle={handleToggle} /> : null}
        {OptionObj.hideArrowIcon ? null : (
          <DynamicSvgImage src={`svg/setting/profile-arrow.svg`} alt="Example SVG" width={18} height={18} />
        )}
      </div>

      {OptionObj.href ? <Link className="absolute w-full h-full" href={OptionObj.href}></Link> : null}
    </div>
  );
}
