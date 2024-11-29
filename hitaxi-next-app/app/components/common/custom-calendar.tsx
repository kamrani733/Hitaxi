'use client';

import React, { Dispatch, SetStateAction } from 'react';
import { Calendar, DateValue, CalendarDate } from '@nextui-org/react';
import { I18nProvider } from '@react-aria/i18n';

interface MyCalendarProps {
  selectedDate: DateValue | undefined;
  setSelectedDate: Dispatch<SetStateAction<DateValue | undefined>>;
}

const MyCalendar: React.FC<MyCalendarProps> = ({
  selectedDate,
  setSelectedDate,
}) => {
  const handleDateChange = (value: DateValue) => {
    setSelectedDate(value);
  };

  return (
    <I18nProvider locale="en-US">
      <Calendar
        showMonthAndYearPickers
        value={selectedDate}
        onChange={handleDateChange}
        lang=""
      />
    </I18nProvider>
  );
};

export default MyCalendar;
