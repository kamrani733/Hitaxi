'use client';

import { CheckboxGroup, Spinner } from "@heroui/react";
import { useEffect, useState } from 'react';
import { CustomCheckbox } from './custom-check-box';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslation } from 'react-i18next';

// Data and Icons
const FilterOptions = [
  { label: 'General', value: 'General' },
  { label: 'Account', value: 'Account' },
  { label: 'Service', value: 'Service' },
  { label: 'Payment', value: 'Payment' },
];
import SearchIcon from '@/public/svg/help/search.svg';

// Components
import FAQItem from './FAQ-item';
import useGetFaq from '@/app/core/services/hooks/profile/useGetFaq';

type FAQType = {
  id: string;
  question: string;
  answer: string;
  keyword: string;
};

export default function FAQSection() {
  const { t } = useTranslation('profile');
  const [groupSelected, setGroupSelected] = useState<string[]>([]);
  const [search, setSearch] = useState<string>('');
  const [filteredData, setFilteredData] = useState<FAQType[] | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  const { FAQs, isLoading } = useGetFaq();

  // Translated filter options
  const translatedFilterOptions = [
    { label: t('General'), value: 'General' },
    { label: t('Account'), value: 'Account' },
    { label: t('Service'), value: 'Service' },
    { label: t('Payment'), value: 'Payment' },
  ];

  useEffect(() => {
    if (!FAQs?.data) return;

    const filter = searchParams.get('filter');
    const results = FAQs.data.filter(
      (item: FAQType) =>
        (item.question.toLowerCase().includes(search.toLowerCase()) ||
          item.answer.toLowerCase().includes(search.toLowerCase())) &&
        (!filter || item.keyword === filter)
    );

    setFilteredData(results);
  }, [search, FAQs, searchParams]);

  useEffect(() => {
    const currentQuery = new URLSearchParams(window.location.search);

    if (groupSelected.length > 0) {
      currentQuery.set('filter', groupSelected[groupSelected.length - 1]);
    } else {
      currentQuery.delete('filter');
    }

    router.push(`?${currentQuery.toString()}`);
  }, [router, groupSelected]);

  const renderFAQItems = () => {
    if (isLoading) return <Spinner className="m-auto" />;
    if (FAQs?.data.message) return <h1 className="text-[18px] m-auto">{FAQs.data.message}</h1>;

    const dataToRender = filteredData ?? FAQs?.data;

    return dataToRender?.map((item: FAQType) => (
      <FAQItem key={item.id} Question={item.question} Answer={item.answer} Type={item.keyword} />
    ));
  };

  return (
    <div className="flex flex-col gap-[24px] w-full mt-[20px] mb-[50px]">
      <div className="overflow-scroll scrollbar-hide">
        <CheckboxGroup
          className="w-[550px] h-[50px]"
          orientation="horizontal"
          value={groupSelected}
          onChange={setGroupSelected}
        >
          {translatedFilterOptions.map((item, index) => (
            <CustomCheckbox key={index} value={item.value}>
              {item.label}
            </CustomCheckbox>
          ))}
        </CheckboxGroup>
      </div>

      <div className="w-full h-[56px] dark:bg-dark2 bg-[#F5F5F5] rounded-[12px] px-[20px] py-[18px] flex justify-between gap-[10px]">
        <SearchIcon />
        <input
          className="h-full w-full outline-none text-[14px] flex items-center bg-transparent text-[#757575]"
          type="text"
          placeholder="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {renderFAQItems()}
    </div>
  );
}
