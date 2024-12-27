'use client';

import { Locale } from '@/app/core/i18n/config';
import { setUserLocale } from '@/app/core/utils/locale';
import { useRouter } from 'next/navigation';
import React from 'react';
import toast from 'react-hot-toast';

export default function LanguageItem({
  id,
  title,
  selected,
  short,
  currentLocale,
}: {
  id: number;
  title: string;
  selected: boolean | undefined;
  short: string;
  currentLocale: string;
}) {
  const ChangeLanguage = (value: string) => {
    const locale = value as Locale;
    setUserLocale(locale);
    toast.success(`language updated to ${title}`);
  };

  return (
    <label
      onClick={() => {
        ChangeLanguage(short);
      }}
      htmlFor={`input_${id}`}
      className="cursor-pointer"
    >
      <div className="flex justify-between">
        <h2 className="text-[18px] ">{title}</h2>
        <input
          id={`input_${id}`}
          type="radio"
          name="lang"
          className="accent-primary w-[20px] cursor-pointer"
          defaultChecked={currentLocale === short ? true : false}
        />
      </div>
    </label>
  );
}
