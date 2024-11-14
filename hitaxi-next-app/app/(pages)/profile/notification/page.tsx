import Navbar from '@/app/components/layout/navbar';
import React from 'react';

const Item = () => {
  return (
    <div className="h-[25px] w-full">
      <h1 className="text-[18px]">General Notification</h1>
    </div>
  );
};

export default function page() {
  return (
    <div>
      <Navbar title="Notification" titleClassName="mt-1" hasChildNode />
      <div className="flex flex-col"></div>
    </div>
  );
}
