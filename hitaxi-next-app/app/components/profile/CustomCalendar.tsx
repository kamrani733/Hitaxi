'use client';

import React, { useState } from 'react';
import { Calendar, DateValue, CalendarDate } from '@nextui-org/react';

const MyCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<DateValue>();

  const handleDateChange = (value: DateValue) => {
    setSelectedDate(value);
  };

  const renderSelectedDate = () => {
    if (!selectedDate) return 'None';

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    if (Array.isArray(selectedDate)) {
      return selectedDate.length > 0
        ? selectedDate.map((date: CalendarDate, index) => (
            <span key={index}>
              {new Date(date.toDate(timeZone)).toDateString()}{' '}
            </span>
          ))
        : 'None';
    }

    return new Date(
      (selectedDate as CalendarDate).toDate(timeZone)
    ).toDateString();
  };

  return (
    <div>
      <h3>Selected Date: {renderSelectedDate()}</h3>

      <Calendar value={selectedDate} onChange={handleDateChange} />
    </div>
  );
};

export default MyCalendar;
