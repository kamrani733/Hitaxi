'use client';
import { useState } from 'react';

interface BookingNavProps {
  selectedStatus: string;
  onStatusChange: (status: string) => void;
}

export default function BookingNav({
  selectedStatus,
  onStatusChange,
}: BookingNavProps) {
  const handleItemClick = (item: string) => {
    onStatusChange(item);
  };

  return (
    <div className="fixed top-16  max-w-screen-sm  w-full dark:bg-dark1 bg-light1 z-20 px-3 pt-2 text-xs flex-col flex items-center justify-center">
      {' '}
      {/* Fixed position */}
      <div className="w-full flex items-center px-3 justify-between gap-x-8">
        <div
          className={`cursor-pointer flex flex-col items-center ${
            selectedStatus === 'Active Now' ? 'text-primary' : 'text-gray-500'
          }`}
          onClick={() => handleItemClick('Active Now')}
        >
          Active Now
          <span
            className={`w-[120%] h-1 mt-2 ${selectedStatus === 'Active Now' && 'bg-primary'}`}
          ></span>
        </div>
        <div
          className={`cursor-pointer flex flex-col items-center ${
            selectedStatus === 'Completed' ? 'text-primary' : 'text-gray-500'
          }`}
          onClick={() => handleItemClick('Completed')}
        >
          Completed
          <span
            className={`w-[120%] h-1 mt-2 ${selectedStatus === 'Completed' && 'bg-primary'}`}
          ></span>
        </div>
        <div
          className={`cursor-pointer flex flex-col items-center ${
            selectedStatus === 'Cancelled' ? 'text-primary' : 'text-gray-500'
          }`}
          onClick={() => handleItemClick('Cancelled')}
        >
          Cancelled
          <span
            className={`w-[120%] h-1 mt-2 ${selectedStatus === 'Cancelled' && 'bg-primary'}`}
          ></span>
        </div>
      </div>
      <hr className="w-full h-[0.px] bg-gray-600" />
    </div>
  );
}
