'use client';

import { NotificationSettingOptionType } from '@/app/core/types/notification-setting-options.type';
import React, { useState } from 'react';

interface ToggleSwitchProps {
  initialState: boolean | undefined;
  onToggle?: (state: boolean) => void;
  ChangableData: NotificationSettingOptionType[];
  setChangableData: (data: NotificationSettingOptionType[]) => void;
  index: any;
}

const NotificationToggle: React.FC<ToggleSwitchProps> = ({
  onToggle,
  initialState,
  ChangableData,
  setChangableData,
  index,
}) => {
  const [isOn, setIsOn] = useState<boolean | undefined>(initialState);

  const handleToggle = () => {
    const newState = !isOn;
    setIsOn(newState);
    if (onToggle) {
      onToggle(newState);
    }

    const updatedData = ChangableData.map((item, idx) =>
      idx === index ? { ...item, status: !isOn } : item
    );
    setChangableData(updatedData);
  };

  return (
    <div
      onClick={handleToggle}
      className={`w-12 h-6  flex items-center rounded-full cursor-pointer p-1 transition-colors duration-300 ${
        isOn ? 'bg-yellow-500' : 'bg-gray-300'
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
          isOn ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </div>
  );
};

export default NotificationToggle;
