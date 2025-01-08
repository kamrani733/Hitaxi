import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

interface CustomCalendarProps {
  selectedDate: Date | null;
  onDateChange: (date: Date | null) => void;
}

const CustomCalendar: React.FC<CustomCalendarProps> = ({
  selectedDate,
  onDateChange,
}) => {
  const [date, setDate] = useState<Date | null>(selectedDate);
  const [isCalendarVisible, setIsCalendarVisible] = useState<boolean>(false);

  useEffect(() => {
    if (selectedDate) {
      setDate(selectedDate); // Initialize the calendar with the selected date if available
    }
  }, [selectedDate]);

  const handleDateChange = (
    value: Date | Date[] | null,
    event?: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (!value) {
      onDateChange(null); // Handle null value if no date is selected
    } else if (Array.isArray(value)) {
      onDateChange(value[0]); // Handle the first date in the array
    } else {
      onDateChange(value); // Handle single date
    }
    setIsCalendarVisible(false); // Hide calendar after date selection
  };

  const toggleCalendarVisibility = () => {
    setIsCalendarVisible(!isCalendarVisible);
  };

  // Format the date to `yyyy-MM-dd`
  const formatDate = (date: Date | null): string => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = `0${date.getMonth() + 1}`.slice(-2); // Add leading zero to month
    const day = `0${date.getDate()}`.slice(-2); // Add leading zero to day
    return `${year}-${month}-${day}`;
  };

  return (
    <>
      <div className="relative">
        {/* Calendar button */}
        <input
          className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] outline-none"
          type="text"
          placeholder="Date of Birth"
          value={formatDate(date)} // Display the date in the correct format
          onClick={toggleCalendarVisibility} // Show calendar on click
          readOnly
        />

        {/* Calendar Container */}
        {isCalendarVisible && (
          <div className="absolute top-[-250px] left-0 w-[250px] z-10">
            {/* Calendar positioned above input */}
            <Calendar
              onChange={(value, event) =>
                handleDateChange(value as Date | Date[] | null, event)
              }
              value={date}
              className="calendar-small"
              next2Label={null}
              prev2Label={null}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default CustomCalendar;
