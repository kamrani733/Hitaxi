'use client';

import { CheckboxGroup } from '@nextui-org/react';
import { useEffect, useState } from 'react';
import { CustomCheckbox } from './CustomCheckbox';
import { useRouter } from 'next/navigation';

const FilterOptions = [
  { label: 'General', value: 'general' },
  { label: 'Account', value: 'account' },
  { label: 'Service', value: 'service' },
  { label: 'payment', value: 'payment' },
];

export default function FAQSection() {
  const [groupSelected, setGroupSelected] = useState<string[]>([]);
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

  return (
    <div className="flex flex-col gap-1 w-full mt-[10px]">
      <div className="overflow-scroll scrollbar-hide">
        <CheckboxGroup
          className={`w-[550px] h-[50px]`}
          orientation="horizontal"
          value={groupSelected}
          onChange={setGroupSelected}
        >
          {FilterOptions.map((item, index) => (
            <CustomCheckbox key={index} value={item.value}>
              {item.label}
            </CustomCheckbox>
          ))}
        </CheckboxGroup>
      </div>

      <p className="mt-4 ml-1 text-default-500">
        Selected: {groupSelected.join(', ')}
      </p>
    </div>
  );
}
