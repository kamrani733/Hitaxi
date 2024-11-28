'use client';

import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useTranslation } from 'react-i18next';

export default function LanguageItem({
  title,
  langKey,
}: {
  title: string;
  langKey: string;
}) {
  const router = useRouter();
  const handleChange = (newLocale: string) => {
    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = date.toUTCString();
    document.cookie = `NEXT_LOCALE=${newLocale};expires=${expires};path=/`;

    router.replace(`/${newLocale}/profile`);
  };

  const getCookie = (name: string) => {
    const match = document.cookie.match(
      new RegExp('(^| )' + name + '=([^;]+)')
    );
    return match ? decodeURIComponent(match[2]) : null;
  };
  const currentLocale = getCookie('NEXT_LOCALE');

  return (
    <label
      htmlFor={`input_${langKey}`}
      className="cursor-pointer"
      onClick={() => {
        handleChange(langKey);
      }}
    >
      <div className="flex justify-between">
        <h2 className="text-[18px] ">{title}</h2>
        <input
          id={`input_${langKey}`}
          type="radio"
          name="lang"
          className="accent-primary w-[20px] cursor-pointer"
          defaultChecked={langKey === currentLocale ? true : false}
        />
      </div>
    </label>
  );
}
