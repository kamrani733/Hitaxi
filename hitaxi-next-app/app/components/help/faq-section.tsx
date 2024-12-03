'use client';

import { CheckboxGroup } from '@nextui-org/react';
import { useEffect, useState, useTransition } from 'react';
import { CustomCheckbox } from './custom-checkbox';
import { useRouter } from 'next/navigation';

// data:
const FilterOptions = [
  { label: 'General', value: 'general' },
  { label: 'Account', value: 'account' },
  { label: 'Service', value: 'service' },
  { label: 'payment', value: 'payment' },
];
import Data from '@/app/config/mock/FAQs.json';

// icons
import SearchIcon from '@/public/svg/help/search.svg';

// components
import FAQItem from './faq-item';
import { useTranslation } from 'react-i18next';

export default function FAQSection() {
  const [groupSelected, setGroupSelected] = useState<string[]>([]);
  const [search, setSearch] = useState<string>();
  const router = useRouter();

  useEffect(() => {
    let currentQuery = new URLSearchParams(window.location.search);
    if (groupSelected.length > 0) {
      currentQuery.set('filter', groupSelected[groupSelected.length - 1]);
      router.push(`?${currentQuery.toString()}`);
    } else {
      currentQuery.delete('filter');
    }
    router.push(`?${currentQuery.toString()}`);
  }, [router, groupSelected]);

  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-[24px] w-full mt-[20px] mb-[50px]">
      <div className="overflow-scroll scrollbar-hide">
        <CheckboxGroup
          className={`w-[550px] h-[50px]`}
          orientation="horizontal"
          value={groupSelected}
          onChange={setGroupSelected}
        >
          {FilterOptions.map((item, index) => (
            <CustomCheckbox key={index} value={item.value}>
              {t(item.label)}
            </CustomCheckbox>
          ))}
        </CheckboxGroup>
      </div>

      <div className="w-full h-[56px] dark:bg-dark2 bg-[#F5F5F5] rounded-[12px] px-[20px] py-[18px] flex justify-between gap-[10px]">
        <SearchIcon className="" />
        <input
          className="h-full w-full outline-none text-[14px] flex items-center bg-transparent text-[#757575] "
          type="text"
          placeholder={t('search')}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
      </div>

      {Data.map((item) => (
        <FAQItem
          key={item.id}
          Question={item.Question}
          Answer={item.Answer}
          Type={item.type}
        />
      ))}
    </div>
  );
}
