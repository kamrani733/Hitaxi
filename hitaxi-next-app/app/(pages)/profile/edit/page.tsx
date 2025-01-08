'use client';

import Navbar from '@/app/components/layout/navbar';
import { useEffect, useState } from 'react';
import Select, { SingleValue } from 'react-select';
import countryList from 'react-select-country-list';
import { useEditProfile } from '@/app/hooks/useEditProfile';
import { useRouter } from 'next/navigation';
import { useGetUser } from '@/app/hooks/useUser';
import emojiFlags from 'emoji-flags';
// Icons
import MailIcon from '@/public/svg/setting/setting-mail.svg';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { countryDialCodes } from '@/app/core/constants/country-code';
import CustomCalendar from '@/app/components/profile/custom-calendar-react';
// Types
type Country = {
  label: string;
  value: string;
  dialCode: string;
  flag: string;
};

export default function Page() {
  const router = useRouter();
  const { mutate } = useEditProfile();
  const { User, isLoading, error } = useGetUser();

  const [name, setName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [mail, setMail] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [gender, setGender] = useState<any>(null); // Using react-select format
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isMessageVisible, setIsMessageVisible] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [isDarkModeOn, setIsDarkModeOn] = useState<boolean>(false);

  // Filtered Country Options based on available codes
  const availableCountryCodes = Object.keys(countryDialCodes); // List of country codes you have
  const countryOptions = countryList()
    .getData()
    .filter((c) => availableCountryCodes.includes(c.value)) // Only show countries with available data
    .map((c) => {
      const flag =
        emojiFlags.data.find((flag: { code: string }) => flag.code === c.value)
          ?.emoji || '';

      const dialCode = countryDialCodes[c.value] || ''; // Lookup dialCode from the mapping

      return {
        label: `${c.label}`, // Only country name
        value: c.value,
        flag,
        dialCode, // Manually added dialCode
      };
    });
  // Function to parse and handle date format
  const parseAndFormatDate = (dateStr: string): Date | null => {
    // Check if it's in YYYY-MM-DD format and parse it
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (regex.test(dateStr)) {
      const parsedDate = new Date(dateStr);
      if (!isNaN(parsedDate.getTime())) return parsedDate;
    }

    // Handle invalid or non-ISO 8601 dates by falling back to a default value
    return null;
  };
  const formatDateForBackend = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };
  // Inside your useEffect
  useEffect(() => {
    if (!isLoading && User) {
      console.log('USer from edit profile', User)
      const [firstName, ...lastNameParts] = User.fullName.split(' ') || [];
      setName(firstName || '');
      setLastName(lastNameParts.join(' ') || '');
      setMail(User.email || '');
      let phoneNumberWithoutCode = User.phoneNumber;
      let countryCode: string = ''; // Default country code
      if (phoneNumberWithoutCode.startsWith('+')) {
        countryCode = User.phoneNumber.split(' ')[0].replace(/[^\d+]/g, ''); // Get the part before the space and remove any non-digit/non-plus characters
        phoneNumberWithoutCode = User.phoneNumber
          .replace(countryCode, '')
          .trim();
      }
      setIsDarkModeOn(User.isDarkModeOn);
      setPhoneNumber(phoneNumberWithoutCode);

      // If User.dateOfBirth exists, use the parsed date, otherwise set it as null
      const parsedDate = parseAndFormatDate(User.dateOfBirth || '');
      setSelectedDate(parsedDate);

      const userCountry = countryOptions.find((c) => c.value === User.country); // Fixed here
      if (userCountry) setSelectedCountry(userCountry);

      setGender(
        User.gender === 'Female'
          ? { value: '1', label: 'Female' }
          : { value: '0', label: 'Male' }
      );
    }

    if (error?.message.includes('401')) {
      router.push('/login');
    }
    console.log('USer from edit profile end', User)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, User, error, router]);

  const handleCountryChange = (selectedOption: SingleValue<Country>) => {
    setSelectedCountry(selectedOption);
  };

  const handleUpdate = async () => {
    if (!selectedCountry) {
      setMessage('Please select a country.');
      setIsMessageVisible(true);
      return;
    }
    const genderValue = gender?.value === '1' ? 'Female' : 'Male';
    // Validate and format dateOfBirth
    let formattedDateOfBirth = '';
    if (selectedDate) {
      formattedDateOfBirth = formatDateForBackend(selectedDate);
    }
    mutate({
      email: mail,
      firstName: name,
      lastName,
      IsDarkModeOn: isDarkModeOn,
      profileImageUrl: '',
      gender: genderValue,
      phoneNumber: `${selectedCountry.dialCode} ${phoneNumber}`,
      country: selectedCountry.value,
      language: 'English',
      dateOfBirth: formattedDateOfBirth,
    });
    setMessage('Profile updated successfully.');
    setIsMessageVisible(true);
  };

  return (
    <div className="mb-[48px]">
      <div className="flex flex-col gap-[24px]">
        <Navbar title="Edit Profile" titleClassName="mt-1" hasChildNode />
        {/* Full Name */}
        <input
          className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] outline-none"
          type="text"
          placeholder="First Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] outline-none"
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        {/* Country Selector */}
        <Select
          value={selectedCountry}
          onChange={handleCountryChange}
          options={countryOptions}
          className="w-full"
          styles={{
            control: (base) => ({
              ...base,
              height: 56,
              borderRadius: 12,
              backgroundColor: '#1F222A', // Background color of the control
              color: 'white', // Default text color for the control
              borderColor: '#444', // Optional: Border color for better appearance
            }),
            singleValue: (base) => ({
              ...base,
              fontSize: '14px',
              color: 'white', // Text color for the selected value
            }),
            option: (base, state) => ({
              ...base,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor:
                state.isSelected || state.isFocused
                  ? '#333' // Background for selected/focused options
                  : '#fff', // Background for normal options
              color:
                state.isSelected || state.isFocused
                  ? 'white' // Text color for selected/focused options
                  : 'black', // Text color for normal options
            }),
            menu: (base) => ({
              ...base,
              backgroundColor: '#fff', // Background for dropdown menu
            }),
            input: (base) => ({
              ...base,
              color: 'white', // White text in the input box when typing
            }),
          }}
          formatOptionLabel={(country: Country) => (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>{country.flag}</span>
              <span>{country.label}</span>
            </div>
          )}
        />

        {/* Phone Number */}
        <div className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] flex items-center gap-3">
          <span>{selectedCountry?.dialCode}</span>
          <input
            className="flex-1 outline-none bg-transparent text-[14px]"
            type="text"
            placeholder="Phone Number"
            value={`| ${phoneNumber}`}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </div>

        {/* Gender Selector */}
        <Select
          value={gender}
          onChange={(e) => setGender(e)}
          options={[
            { value: '0', label: 'Male' },
            { value: '1', label: 'Female' },
          ]}
          className="w-full"
          styles={{
            control: (base) => ({
              ...base,
              height: 56,
              borderRadius: 12,
              backgroundColor: '#1F222A', // White background for the control (main select)
              color: 'white', // White text for the control
            }),
            singleValue: (base) => ({
              ...base,
              fontSize: '14px',
              color: 'white', // White text for selected value
            }),
            option: (base, state) => ({
              ...base,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor:
                state.isSelected || state.isFocused
                  ? '#333' // Dark background for selected/focused options
                  : '#fff', // Light background for normal options
              color:
                state.isSelected || state.isFocused
                  ? 'white' // White text for selected/focused options
                  : 'black', // Black text for normal options
            }),
            menu: (base) => ({
              ...base,
              backgroundColor: '#fff', // White background for dropdown (menu)
            }),
          }}
        />

        {/* Date of Birth */}
        <CustomCalendar
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
        />

        {/* Email */}
        <div className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] flex items-center">
          <input
            className="flex-1 outline-none bg-transparent text-[14px]"
            type="email"
            placeholder="Email"
            value={mail}
            onChange={(e) => setMail(e.target.value)}
          />
          <MailIcon className="dark:stroke-white stroke-black" />
        </div>
        {/* Update Button */}
        <CustomBT title="Update" onclick={handleUpdate} />
        {/* Notification */}
        {isMessageVisible && (
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-lg shadow-md">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
