'use client';

import Navbar from '@/app/components/layout/navbar';
import React, { useEffect } from 'react';

import Item from '@/app/components/items/language-item';

// data
import Languages from '@/app/config/mock/languages.json';
import { useTranslation } from 'react-i18next';

export default function Page() {
  const { t } = useTranslation();

  return (
    <div>
      <Navbar title="Language" hasChildNode moreOptionEnable />

      <div className="flex flex-col gap-[40px] mt-[23px] mb-[23px]">
        <h1 className="text-[22px] font-[700]">{t('Suggested')}</h1>
        {Languages[0].suggested.map((item) => (
          <Item key={item.id} title={item.title} langKey={item.key} />
        ))}
      </div>

      {/* <span className="w-full h-0 border border-dark3 block rounded-full"></span>

      <div className="flex flex-col gap-[40px] mt-[23px]">
        <h1 className="text-[22px] font-[700]">Others</h1>
        {Languages[0].other.map((item) => (
          <Item
            key={item.id}
            id={item.id}
            title={item.title}
            selected={item.selected}
          />
        ))}
      </div> */}
    </div>
  );
}
