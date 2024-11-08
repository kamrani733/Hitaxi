'use client';

import { CheckboxGroup } from '@nextui-org/react';
import { useState } from 'react';
import { CustomCheckbox } from './CustomCheckbox';

const FilterOptions = [
  { label: 'General', value: 'general' },
  { label: 'Account', value: 'account' },
  { label: 'Service', value: 'service' },
  { label: 'payment', value: 'payment' },
];

export default function FAQSection() {
  const [groupSelected, setGroupSelected] = useState<string[]>([]);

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
