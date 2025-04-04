'use client';

import Navbar from '@/app/components/layout/navbar';
import React from 'react';
import Item from '@/app/components/items/language-item';
import Languages from '@/app/config/mock/languages.json';
import { useTranslation } from 'react-i18next';

export default function Page() {
  const { t, i18n } = useTranslation('translation');

  return (
    <div>
      <Navbar title={t('Language')} hasChildNode moreOptionEnable />

      <div className="flex flex-col gap-[40px] mt-[23px] mb-[23px]">
        <h1 className="text-[22px] font-[700]">{t('Suggested')}</h1>
        {Languages[0].suggested.map((item) => (
          <Item key={item.id} id={item.id} title={item.title} short={item.short} currentLocale={i18n.language} />
        ))}
      </div>
    </div>
  );
}
