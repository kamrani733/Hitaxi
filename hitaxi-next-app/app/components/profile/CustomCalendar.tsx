'use client';

import React, { Dispatch, SetStateAction } from 'react';
import { Calendar, DateValue, CalendarDate } from '@nextui-org/react';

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
    <div>
      <Calendar
        showMonthAndYearPickers
        value={selectedDate}
        onChange={handleDateChange}
      />
    </div>
  );
};

export default MyCalendar;
