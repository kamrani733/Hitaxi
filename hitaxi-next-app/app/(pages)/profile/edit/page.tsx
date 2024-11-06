'use client';

import Navbar from '@/app/components/layout/navbar';
import CustomCalendar from '@/app/components/profile/CustomCalendar';
import { useState } from 'react';
import { CalendarDate, DateValue } from '@nextui-org/calendar';
import { parseDate } from '@internationalized/date';

//icons
import CalendarIcon from '@/public/svg/setting/setting-calendar.svg';
import CloseIcon from '@/public/svg/setting/setting-close.svg';

export default function Page() {
  const [name, setName] = useState<string>('Andrew');
  const [lastName, setLastName] = useState<string>('Ainsley');
  const [isShowCalendar, setIsShowCalendar] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<DateValue | undefined>(
    parseDate('2024-03-07')
  );

  const showCalendar = () => {
    setIsShowCalendar(!isShowCalendar);
  };

  const renderSelectedDate = () => {
    if (!selectedDate) return 'None';

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    if (Array.isArray(selectedDate)) {
      return selectedDate.length > 0
        ? selectedDate.map((date: CalendarDate, index) => (
            <span key={index}>
              {new Date(date.toDate(timeZone)).toDateString()}
            </span>
          ))
        : 'None';
    }

    return new Date(
      (selectedDate as CalendarDate).toDate(timeZone)
    ).toDateString();
  };

  return (
    <div className="flex flex-col gap-[24px]">
      <Navbar title="Edit Profile" titleClassName="mt-1" hasChildNode />

      <div className="w-full h-[56px] bg-dark2 rounded-[12px] px-[20px] py-[18px]">
        <input
          className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
      </div>

      <div className="w-full h-[56px] bg-dark2 rounded-[12px] px-[20px] py-[18px]">
        <input
          className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
          type="text"
          value={lastName}
          onChange={(e) => {
            setLastName(e.target.value);
          }}
        />
      </div>

      <div className="w-full h-[56px] bg-dark2 rounded-[12px] px-[20px] py-[18px] text-[14px] flex justify-between relative">
        <span
          className="hover:scale-105 transition-all cursor-pointer"
          onClick={showCalendar}
        >
          {!selectedDate ? 'Wed Nov 06 2024' : renderSelectedDate()}
        </span>

        {isShowCalendar ? (
          <CloseIcon
            className="hover:scale-105 transition-all cursor-pointer"
            onClick={showCalendar}
          />
        ) : (
          <CalendarIcon
            className="hover:scale-105 transition-all cursor-pointer"
            onClick={showCalendar}
          />
        )}

        {isShowCalendar ? (
          <div className="absolute left-1/2 transform -translate-x-1/2 ">
            <CustomCalendar
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
