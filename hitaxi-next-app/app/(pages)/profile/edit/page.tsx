'use client';

import Navbar from '@/app/components/layout/navbar';
import { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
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
import { inherits } from 'util';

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
  const [isDarkModeOn, setIsDarkModeOn] = useState<boolean>(localStorage.getItem('theme') === 'dark');

  // Filtered Country Options based on available codes
  const availableCountryCodes = Object.keys(countryDialCodes); // List of country codes you have
  const countryOptions = countryList()
    .getData()
    .filter((c) => availableCountryCodes.includes(c.value)) // Only show countries with available data
    .map((c) => {
      const flag = emojiFlags.data.find((flag: { code: string }) => flag.code === c.value)?.emoji || '';

      const dialCode = countryDialCodes[c.value] || ''; // Lookup dialCode from the mapping

      return {
        label: `${c.label}`, // Only country name
        value: c.value,
        flag,
        dialCode, // Manually added dialCode
      };
    });

  useEffect(() => {
    if (!isLoading && User) {
      const [firstName, ...lastNameParts] = User.fullName.split(' ') || [];
      setName(firstName || '');
      setLastName(lastNameParts.join(' ') || '');
      setMail(User.email || '');
      let phoneNumberWithoutCode = User.phoneNumber;
      let countryCode: string = ''; // Default country code
      if (phoneNumberWithoutCode.startsWith('+')) {
        countryCode = User.phoneNumber.split(' ')[0].replace(/[^\d+]/g, ''); // Get the part before the space and remove any non-digit/non-plus characters
        phoneNumberWithoutCode = User.phoneNumber.replace(countryCode, '').trim();
      }
      setIsDarkModeOn(User.isDarkModeOn);
      setPhoneNumber(phoneNumberWithoutCode);
      setSelectedDate(User.dateOfBirth ? new Date(User.dateOfBirth) : null);
      const userCountry = countryOptions.find((c) => c.value === User.country); // Fixed here

      console.log('userCountry', userCountry);
      if (userCountry) setSelectedCountry(userCountry);
      setGender(User.gender === 'Female' ? { value: '1', label: 'Female' } : { value: '0', label: 'Male' });
    }

    if (error?.message.includes('401')) {
      router.push('/login');
    }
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
      dateOfBirth: selectedDate ? selectedDate.toISOString() : '',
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
          className="w-full border-0 h-[56px] dark:bg-dark2  bg-light0 rounded-[12px] outline-none"
          styles={{
            control: (base) => ({
              ...base,
              height: 56,
              borderRadius: 12,
              border: 0,
              backgroundColor: 'inherit',
              outline: 'none',
              boxShadow: 'none',
              padding: '0 20px',
            }),
            singleValue: (base) => ({
              ...base,
              fontSize: '14px',
              color: 'inherit',
            }),
            option: (base, state) => ({
              ...base,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'inherit',
              color: isDarkModeOn ? 'white' : 'black',
            }),
            menu: (base) => ({
              ...base,
              backgroundColor: 'inherit',
            }),
            input: (base) => ({
              ...base,
              backgroundColor: 'inherit',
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
        <div className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] flex items-center gap-2">
          <span>{selectedCountry?.dialCode} |</span>{' '}
          <input
            className="flex-1 outline-none bg-transparent text-[14px]"
            type="text"
            placeholder="Phone Number"
            value={phoneNumber}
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
          className="w-full h-[56px] dark:bg-dark2  bg-light0 rounded-[12px]  outline-none"
          styles={{
            control: (base) => ({
              ...base,
              height: 56,
              borderRadius: 12,
              border: 0,
              backgroundColor: 'inherit',
              outline: 'none',
              boxShadow: 'none',
              padding: '0 20px',
            }),
            singleValue: (base) => ({
              ...base,
              fontSize: '14px',
              color: 'inherit',
            }),
            option: (base, state) => ({
              ...base,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'inherit',
              color: isDarkModeOn ? 'white' : 'black',
            }),
            menu: (base) => ({
              ...base,
              backgroundColor: 'inherit',
            }),
            input: (base) => ({
              ...base,
              backgroundColor: 'inherit',
            }),
          }}
        />

        {/* Date of Birth */}
        <DatePicker
          selected={selectedDate}
          onChange={(date: Date | null) => setSelectedDate(date)}
          placeholderText="Select Date of Birth"
          className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] outline-none"
          dateFormat="yyyy-MM-dd"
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
