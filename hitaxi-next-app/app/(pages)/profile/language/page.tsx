import Navbar from '@/app/components/layout/navbar';
import React from 'react';

import Item from '@/app/components/items/language-item';

// data
import Languages from '@/app/config/mock/languages.json';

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
