'use client';

import MorePath from '@/public/svg/setting/profile-arrow.svg';
import Link from 'next/link';
import ThemeSwitch from '../common/toggle-switch';
import { ReactElement, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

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

type LangType = {
  uk: string;
  en: string;
  fr: string;
  it: string;
};
const Languages: LangType = {
  uk: 'Ukrainian',
  en: 'English',
  it: 'Italian',
  fr: 'French',
};

export default function SettingItem({ OptionObj, onClick }: propTypes) {
  const handleToggle = (newState: boolean) => {
    if (newState) {
      localStorage.setItem('theme', 'dark');
      document.body.classList.add('dark');
    } else {
      localStorage.setItem('theme', 'light');
      document.body.classList.remove('dark');
    }
  };

  const { t, i18n } = useTranslation();
  const key = i18n.language as keyof LangType;

  return (
    <div
      className={`w-full h-[25px] flex justify-between items-center pl-2 ${OptionObj.type === 'toggle' ? ' ' : ' hover:scale-[1.01] transition-all '} cursor-pointer relative`}
      onClick={onClick == null ? () => {} : onClick}
    >
      <div className="flex gap-[16px] w-fit items-center">
        {OptionObj.icon}
        <span className={`${OptionObj.type === 'logout' && 'text-[#F75555]'}`}>
          {t(OptionObj.label)}
        </span>
      </div>

      <div className="flex gap-[16px]">
        {OptionObj.type === 'select' ? <span>{Languages[key]}</span> : null}
        {OptionObj.type === 'toggle' ? (
          <ThemeSwitch onToggle={handleToggle} />
        ) : null}
        {OptionObj.hideArrowIcon ? null : (
          <MorePath className="dark:stroke-white stroke-black" />
        )}
      </div>

      {OptionObj.href ? (
        <Link className="absolute w-full h-full" href={OptionObj.href}></Link>
      ) : null}
    </div>
  );
}
