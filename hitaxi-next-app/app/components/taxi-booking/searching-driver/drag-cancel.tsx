'use client';
import React, { useRef, useState } from 'react';
import CloseIcon from '@/public/svg/searching/close.svg';
import { useRouter } from 'next/navigation';
import Draggable, { DraggableData, DraggableEvent } from 'react-draggable';
import { useTranslation } from 'react-i18next';

const DragCancel: React.FC = () => {
  const router = useRouter();
  const { t } = useTranslation('home');

  const onCancel = () => {
    router.push('/cancel-trip');
  };

  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDragEnd = (e: DraggableEvent, data: DraggableData) => {
    setIsDragging(false);
    if (data.x >= 120) {
      onCancel();
    }
  };

  const nodeRef = useRef(null);
  return (
    <div className="h-[90px] space-y-6 relative rounded-full w-[230px] bg-dark3">
      <Draggable
        axis="x"
        onStart={handleDragStart}
        position={{ x: 0, y: 0 }}
        onStop={handleDragEnd}
        bounds={{ left: 0, top: 0, right: 140, bottom: 0 }}
      >
        <div
          ref={nodeRef}
          className={`w-16 h-16 bg-primary200 text-black flex items-center z-50 justify-center rounded-full shadow-md cursor-pointer absolute top-3 left-4 ${
            isDragging ? 'opacity-100' : 'opacity-100'
          }`}
        >
          <CloseIcon />
        </div>
      </Draggable>

      {isDragging ? (
        <p className="absolute right-5 top-1 mb-5 text-white text-[20px] animate-blink">{'> > > > > > >'}</p>
      ) : (
        <p className="absolute right-4 top-2 mb-5 text-white">{t('Slide to Cancel')}</p>
      )}

      <div className={`w-16 h-16 rounded-lg m-0 absolute right-2 top-[-10px]`}></div>
    </div>
  );
};

export default DragCancel;
