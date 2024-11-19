import Navbar from '@/app/components/layout/navbar';
import React from 'react';

// data
import Languages from '@/app/data/languages.json';

const Item = ({
  id,
  title,
  selected,
}: {
  id: number;
  title: string;
  selected: boolean | undefined;
}) => {
  return (
    <label htmlFor={`input_${id}`} className="cursor-pointer">
      <div className="flex justify-between">
        <h2 className="text-[18px] ">{title}</h2>
        <input
          id={`input_${id}`}
          type="radio"
          name="lang"
          className="accent-[#FEBB1B] w-[20px] cursor-pointer"
          defaultChecked={selected}
        />
      </div>
    </label>
  );
};

export default function page() {
  return (
    <div>
      <Navbar title="Language" hasChildNode moreOptionEnable />

      <div className="flex flex-col gap-[40px] mt-[23px] mb-[23px]">
        <h1 className="text-[22px] font-[700]">Suggested</h1>
        {Languages[0].suggested.map((item) => (
          <Item
            key={item.id}
            id={item.id}
            title={item.title}
            selected={item.selected}
          />
        ))}
      </div>

      <span className="w-full h-0 border border-[#35383F] block rounded-full"></span>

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
      </div>
    </div>
  );
}
