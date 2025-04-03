'use client';

import Navbar from '@/app/components/layout/navbar';
import React, { useEffect } from 'react';

import Item from '@/app/components/items/language-item';

// data
import Languages from '@/app/config/mock/languages.json';
import { getUserLocale } from '@/app/core/utils/locale';
import { useTranslation } from 'react-i18next';

export default function Page() {
  // const currLocale = await getUserLocale();
  const { t, i18n } = useTranslation('translation');

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('i18nextLng', lng);
  };

  return (
    <div>
      <Navbar title="Language" hasChildNode moreOptionEnable />
      <div>{t('welcome')}</div>
      <button onClick={() => changeLanguage('en')}>English</button>
      <button onClick={() => changeLanguage('es')}>Spanish</button>

      <div className="flex flex-col gap-[40px] mt-[23px] mb-[23px]">
        <h1 className="text-[22px] font-[700]">Suggested</h1>
        {Languages[0].suggested.map((item) => (
          <Item
            key={item.id}
            id={item.id}
            title={item.title}
            selected={item.selected}
            short={item.short}
            currentLocale={i18n.language[0]}
          />
        ))}
      </div>
    </div>
  );
}
