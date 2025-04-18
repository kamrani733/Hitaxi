'use client';

import { useChangeLanguage } from '@/app/locales/change-language';
import React from 'react';

export default function LanguageItem({
  id,
  title,
  short,
  currentLocale,
}: {
  id: number;
  title: string;
  short: string;
  currentLocale: string;
}) {
  const { change } = useChangeLanguage();

  return (
    <label
      onClick={() => {
        change(short);
      }}
      htmlFor={`input_${id}`}
      className="cursor-pointer"
    >
      <div className="flex justify-between">
        <h2 className="text-[18px]">{title}</h2>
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
