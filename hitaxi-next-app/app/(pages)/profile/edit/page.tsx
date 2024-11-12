'use client';

import Navbar from '@/app/components/layout/navbar';
import CustomCalendar from '@/app/components/profile/CustomCalendar';
import { useEffect, useState } from 'react';
import { CalendarDate, DateValue } from '@nextui-org/calendar';
import { parseDate } from '@internationalized/date';
import { Select, SelectItem } from '@nextui-org/select';
import { Selection } from '@nextui-org/react';

//icons
import CalendarIcon from '@/public/svg/setting/setting-calendar.svg';
import CloseIcon from '@/public/svg/setting/setting-close.svg';
import MailIcon from '@/public/svg/setting/setting-mail.svg';
import SelectorIcon from '@/public/svg/setting/setting-selector.svg';

export default function Page() {
  const [name, setName] = useState<string>('Andrew');
  const [lastName, setLastName] = useState<string>('Ainsley');
  const [mail, setMail] = useState<string>('andrew_ainsley@yourdomain.com');
  const [phoneNumber, setPhoneNumber] = useState<string>('+1 111 467 378 399');
  const [country, setCountry] = useState<Selection>(new Set(['1']));
  const [gender, setGender] = useState<Selection>(new Set(['1']));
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

  const SelectorIconCustom = () => {
    return <SelectorIcon className="dark:fill-white fill-black" />;
  };

  return (
    <div className="mb-[48px]">
      <div className="flex flex-col gap-[24px]">
        <Navbar title="Edit Profile" titleClassName="mt-1" hasChildNode />

        <div className="w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px]">
          <input
            className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </div>

        <div className="w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px]">
          <input
            className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
            type="text"
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value);
            }}
          />
        </div>

        <div
          onClick={showCalendar}
          className="cursor-pointer w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px] text-[14px] flex justify-between relative"
        >
          <span className="hover:scale-105 transition-all cursor-pointer">
            {!selectedDate ? 'Wed Nov 06 2024' : renderSelectedDate()}
          </span>

          {isShowCalendar ? (
            <CloseIcon
              className="hover:scale-105 transition-all cursor-pointer dark:stroke-white stroke-black"
              onClick={showCalendar}
            />
          ) : (
            <CalendarIcon
              className="hover:scale-105 transition-all cursor-pointe dark:stroke-white stroke-black"
              onClick={showCalendar}
            />
          )}

          {isShowCalendar ? (
            <div className="absolute left-1/2 transform -translate-x-1/2 z-50">
              <CustomCalendar
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
              />
            </div>
          ) : null}
        </div>

        <div className="w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px] flex justify-between">
          <input
            className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
            type="text"
            value={mail}
            onChange={(e) => {
              setMail(e.target.value);
            }}
          />
          <MailIcon className="dark:stroke-white stroke-black" />
        </div>

        <Select
          label=""
          className="w-full"
          style={{
            borderRadius: '12px',
            height: '56px',
            outline: 'none',
            paddingRight: '20px',
            paddingLeft: '20px',
          }}
          classNames={{ selectorIcon: 'mr-2' }}
          selectorIcon={<SelectorIconCustom />}
          onSelectionChange={setCountry}
          selectedKeys={country}
        >
          <SelectItem key={1}> United States </SelectItem>
          <SelectItem key={2}> Country 2 </SelectItem>
          <SelectItem key={3}> Country 3 </SelectItem>
          <SelectItem key={4}> Country 4 </SelectItem>
        </Select>

        <div className="w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px]">
          <input
            className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
            type="text"
            value={phoneNumber}
            onChange={(e) => {
              setPhoneNumber(e.target.value);
            }}
          />
        </div>

        <Select
          label=""
          className="w-full"
          style={{
            borderRadius: '12px',
            height: '56px',
            outline: 'none',
            paddingRight: '20px',
            paddingLeft: '20px',
          }}
          classNames={{ selectorIcon: 'mr-2' }}
          selectorIcon={<SelectorIconCustom />}
          onSelectionChange={setGender}
          selectedKeys={gender}
        >
          <SelectItem key={1}> Male </SelectItem>
          <SelectItem key={2}> Female </SelectItem>
        </Select>

        <button className="bg-[#FEBB1B] w-full h-[58px] flex justify-center items-center text-[#35383F] cursor-pointer hover:scale-[1.01] transition-all rounded-[100px] font-[700] shadow-custom mt-[54px]">
          Update
        </button>
      </div>
    </div>
  );
}
