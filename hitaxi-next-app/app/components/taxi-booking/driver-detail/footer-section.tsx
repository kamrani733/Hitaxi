import React from 'react';
import MessageIcon from '@/public/svg/driver-detail/message.svg';
import CallIcon from '@/public/svg/driver-detail/call.svg';
import { DriverProfile } from '@/app/core/types/Driver.type';

export default function FooterSection() {
  return (
    <div className="w-full h-[130px] border-t-1 dark:border-dark3 border-gray-200 rounded-full mt-10 flex items-center justify-center gap-6  ">
      <MessageIcon className="cursor-pointer hover:scale-105 transition-all" />
      <CallIcon className="cursor-pointer hover:scale-105 transition-all" />
    </div>
  );
}
