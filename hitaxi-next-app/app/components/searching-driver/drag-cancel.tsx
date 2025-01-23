'use client';

import React, { useState } from 'react';

import CloseIcon from '@/public/svg/searching/close.svg';
import { useRouter } from 'next/navigation';

type DragCancelProps = {
  onCancel: () => void;
};

const DragCancel: React.FC = () => {
  const router = useRouter();

  const onCancel = () => {
    router.push('/cancel-trip');
  };

  const [isDragging, setIsDragging] = useState(false);
  const [isOverTarget, setIsOverTarget] = useState(false);

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    if (isOverTarget) {
      onCancel();
    }
  };

  const handleDragOverTarget = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOverTarget(true);
  };

  const handleDragLeaveTarget = () => {
    setIsOverTarget(false);
  };

  return (
    <div className="h-[90px] space-y-6 relative rounded-full w-[230px] bg-dark3">
      <div
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        className={`w-16 h-16 bg-primary200 text-black flex items-center justify-center rounded-full shadow-md cursor-pointer absolute top-3 left-4 ${
          isDragging ? 'opacity-100' : 'opacity-100'
        }`}
      >
        <CloseIcon />
      </div>
      <p className="absolute right-4 top-2 mb-5  text-white">Slide to Cancels</p>
      <div
        onDragOver={handleDragOverTarget}
        onDragLeave={handleDragLeaveTarget}
        onDrop={handleDragEnd}
        className={`w-16 h-16 rounded-lg m-0 absolute right-2 top-[-10px]`}
      ></div>
    </div>
  );
};

export default DragCancel;
