'use client';

import { useState } from 'react';
import { useRouter } from 'next/router';
import CallItem from '@/app/components/items/CallItem';
import callData from '@/app/data/calls.json';
import Image from 'next/image';
import AddButton from '@/public/svg/add-button.svg';
import HorizontalBar from '@/app/components/layout/horizontalbar';
import Navbar from '@/app/components/layout/navbar';
import BottomBar from '@/app/components/layout/bottombar';
import SideNav from '@/app/components/navbars/SideNav';

export default function Call(): JSX.Element {
  return (
    <div className="w-full max-w-sm flex flex-col flex-grow h-screen">
      <div className="max-h-full p-6 overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-400 scrollbar-hide">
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
        <AddButton className="duration-500 ease-in-out cursor-pointer absolute bottom-1/4 right-10" />
      </div>
      <SideNav showLocationInput={false} showToggle={false} />
    </div>
  );
}
