'use client';

import DynamicSvgImage from './dynamic-svg-image';
import Link from 'next/link';
import ThemeSwitch from './toggle-switch';
import { ReactElement, useContext, useEffect, useState } from 'react';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useEditProfile } from '@/app/core/services/hooks/profile/useEditProfile';
import { shareURL } from '@telegram-apps/sdk-react';
import { useTranslation } from 'react-i18next';
import { shareURL, miniApp } from '@telegram-apps/sdk-react';
import { TelegramContext } from '../providers/TelegramProvider';
import toast from 'react-hot-toast';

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

export default function SettingItem({ OptionObj, onClick }: propTypes) {
  const { t, i18n } = useTranslation('translation');
  const [CurrLocale, setCurrLocale] = useState<string>();
  const { User } = useGetUser();
  const { mutate } = useEditProfile();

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

  const HandleInvite = () => {
    if (miniApp.isSupported()) {
      shareURL('check this out! @HiTaxiTestBot');
    } else {
      navigator.clipboard.writeText('check this Id in Telegram ! @HiTaxiTestBot');
      toast.success('Invite Friend Text Coppied !');
    }
  };

  useEffect(() => {
    setCurrLocale(i18n.language);
  }, [i18n.language]);

  return (
    <div
      className={`w-full h-[25px] flex justify-between items-center pl-2 ${OptionObj.type === 'toggle' ? ' ' : ' hover:scale-[1.01] transition-all '} cursor-pointer relative`}
      onClick={OptionObj.type === 'invite' ? HandleInvite : onClick == null ? () => {} : onClick}
    >
      <div className="flex gap-[16px] w-fit items-center">
        {OptionObj.icon}
        <span className={`${OptionObj.type === 'logout' && 'text-[#F75555]'}`}>{t(OptionObj.label)}</span>
      </div>

      <div className="flex gap-[16px]">
        {OptionObj.type === 'select' ? <span>{CurrLocale === 'en' ? 'English' : 'Ukrainian'}</span> : null}
        {OptionObj.type === 'toggle' ? <ThemeSwitch onToggle={handleToggle} /> : null}
      </div>

      {OptionObj.href ? <Link className="absolute w-full h-full" href={OptionObj.href}></Link> : null}
    </div>
  );
}
