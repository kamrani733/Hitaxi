'use client';

//icons
import CalendarIcon from '@/public/svg/setting/setting-calendar.svg';
import CloseIcon from '@/public/svg/setting/setting-close.svg';

import Navbar from '@/app/components/layout/navbar';
import CardSVG from '@/app/components/profile/card-svg';
import { CalendarDate, DateValue } from '@nextui-org/calendar';
import CustomCalendar from '@/app/components/common/custom-calendar';

import { useState } from 'react';
import { parseDate } from '@internationalized/date';
import CustomBT from '@/app/components/common/Button/custom-BT';
import { useTranslation } from 'react-i18next';

export default function Page() {
  const [cardName, setCardName] = useState<string>('Andrew Ainsley');
  const [cardNumber, setCardNumber] = useState<string>('2672 4738 7837 7285');
  const [cvv, setCvv] = useState<number>(699);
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

  const { t } = useTranslation();

  return (
    <div className="mb-[50px]">
      <Navbar
        title="Add New Card"
        titleClassName="mt-1"
        hasChildNode
        moreOptionEnable
      />

      <CardSVG />

      <h1 className="text-[18px] mb-[12px] mt-[24px] ml-1">{t('Card Name')}</h1>
      <div className="w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px]">
        <input
          className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
          type="text"
          value={cardName}
          onChange={(e) => {
            setCardName(e.target.value);
          }}
        />
      </div>

      <h1 className="text-[18px] mb-[12px] mt-[24px] ml-1">
        {t('Card Number')}
      </h1>
      <div className="w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px]">
        <input
          className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
          type="text"
          value={cardNumber}
          onChange={(e) => {
            setCardNumber(e.target.value);
          }}
        />
      </div>

      <div className="flex justify-between gap-[20px]">
        <div className="w-1/2">
          <h1 className="text-[18px] mb-[12px] mt-[24px] ml-1">
            {t('Expiry Date')}
          </h1>
          <div
            onClick={showCalendar}
            className="cursor-pointer w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px] text-[14px] flex justify-between relative"
          >
            <span className="hover:scale-105 transition-all cursor-pointer truncate overflow-hidden max-w-[150px]">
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
              <div className="absolute top-[-315px] left-[100%] transform -translate-x-1/2 z-50">
                <CustomCalendar
                  selectedDate={selectedDate}
                  setSelectedDate={setSelectedDate}
                />
              </div>
            ) : null}
          </div>
        </div>

        <div className="w-1/2">
          <h1 className="text-[18px] mb-[12px] mt-[24px] ml-1">CVV</h1>
          <div className="w-full h-[56px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] px-[20px] py-[18px]">
            <input
              className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
              type="Number"
              value={cvv}
              onChange={(e) => {
                setCvv(Number(e.target.value));
              }}
            />
          </div>
        </div>
      </div>

      <CustomBT title="Add Card" />
    </div>
  );
}
