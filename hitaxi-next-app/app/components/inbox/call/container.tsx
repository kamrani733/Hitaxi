'use client';

import { useState } from 'react';
import { useRouter } from 'next/router';
import CallItem from '@/app/components/items/call-item';
import callData from '@/app/config/mock/calls.json';
import Image from 'next/image';
import AddButton from '@/public/svg/add-button.svg';
import HorizontalBar from '@/app/components/layout/horizontal-bar';
import Navbar from '@/app/components/layout/navbar';
import BottomBar from '@/app/components/layout/bottom-bar';
import SideNav from '@/app/components/navbars/side-nav';

export default function Container(): JSX.Element {
  return (
    <div className="max-w-screen-sm flex flex-col flex-grow h-screen ">
      <div className="max-h-full overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-400 scrollbar-hide">
        <Navbar
          title="Inbox"
          hasChildNode={false}
          searchEnable={true}
          moreOptionEnable={true}
        />

        <HorizontalBar initialRoute={'call'} />
        {callData.map((call) => (
          <CallItem
            key={call.id}
            name={call.name}
            type={call.type}
            date={call.date}
            imageUrl={call.avatarUrl}
          />
        ))}
        <AddButton className="duration-500 ease-in-out cursor-pointer absolute bottom-20 right-10" />
      </div>
      <SideNav />
    </div>
  );
}
