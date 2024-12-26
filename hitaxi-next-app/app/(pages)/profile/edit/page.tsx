'use client';

import Navbar from '@/app/components/layout/navbar';
import CustomCalendar from '@/app/components/profile/custom-calendar';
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
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { useEditProfile } from '@/app/hooks/useEditProfile';

// data:
import Countries from '@/app/config/mock/countries.json';
import { useRouter } from 'next/navigation';
import { useGetUser } from '@/app/hooks/useUser';

type Country = {
  name: string;
  code: string;
  emoji: string;
  unicode: string;
  image: string;
  dial_code: string;
};

export default function Page() {
  const router = useRouter();
  const { mutate } = useEditProfile();
  const { User, isLoading, error } = useGetUser();
  const [name, setName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [mail, setMail] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [gender, setGender] = useState<Selection>(new Set(['0']));
  const [isShowCalendar, setIsShowCalendar] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<DateValue | undefined>();
  const [isMessageVisible, setIsMessageVisible] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState<Country>(Countries[0]);
  const [message, setMessage] = useState<string>('');
  const [country, setCountry] = useState<string>('');

  useEffect(() => {
    if (!isLoading && User) {
      const isValidFullName = User.fullName?.trim().includes(' ');
      const isValidEmail = User.email?.includes('@');
      const isValidDateOfBirth =
        User.dateOfBirth && parseDate(User.dateOfBirth);
      const isValidCountry =
        User.country && Countries.some((item) => item.name === User.country);
      const isValidPhoneNumber = User.phoneNumber?.length >= 10;
      const isValidGender = User.gender === 'Female' || User.gender === 'Male';

      if (isValidFullName) {
        const [firstName, ...lastNameParts] = User.fullName.split(' ');
        setName(firstName);
        setLastName(lastNameParts.join(' '));
      }

      if (isValidEmail) setMail(User.email);
      if (isValidDateOfBirth) setSelectedDate(parseDate(User.dateOfBirth));
      if (isValidCountry) {
        setSelectedCountry(
          Countries.find((item) => item.name === User.country) || Countries[0]
        );
        setCountry(User.country);
      }
      setPhoneNumber(User.phoneNumber);
      if (isValidGender)
        setGender(new Set([User.gender === 'Female' ? '1' : '0']));
    }

    if (error?.message.includes('401')) {
      router.push('/login');
    }
  }, [isLoading, User, error, router]);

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

  const handleUpdate = async () => {
    try {
      const genderValue = Array.from(gender)[0] as string;
      mutate(
        {
          email: mail,
          firstName: name,
          lastName,
          profileImageUrl: '',
          gender: genderValue === '1' ? 'Female' : 'Male',
          phoneNumber: phoneNumber,
          country: selectedCountry.name,
          language: 'English',
        },
        {
          onSuccess: () => {
            setMessage('Profile updated successfully!');
            setIsMessageVisible(true);
            setTimeout(() => setIsMessageVisible(false), 3000); // Hide after 3 seconds
          },
          onError: (error) => {
            setMessage(`Error updating profile: ${error.message || error}`);
            setIsMessageVisible(true);
            setTimeout(() => setIsMessageVisible(false), 5000); // Hide after 5 seconds
            if (error.message.includes('401')) {
              router.push('/login'); // Redirect to login page
            }
          },
        }
      );
    } catch (error) {
      setMessage('Unexpected error occurred!');
      setIsMessageVisible(true);
      setTimeout(() => setIsMessageVisible(false), 5000);
    }
  };

  if (isLoading) {
    // Display a loading spinner or placeholder while the user data is loading
    return (
      <div className="flex justify-center items-center h-screen">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="mb-[48px]">
      <div className="flex flex-col gap-[24px]">
        <Navbar title="Edit Profile" titleClassName="mt-1" hasChildNode />

        <div className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px]">
          <input
            className="h-full w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </div>

        <div className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px]">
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
          className="cursor-pointer w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] text-[14px] flex justify-between relative"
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

        <div className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] flex justify-between">
          <input
            className="h-full disabled w-full outline-none text-[14px] bg-dark flex items-center bg-transparent"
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
          items={Countries}
          aria-label="Select country"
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
          selectedKeys={new Set([selectedCountry.code])} // Set the default value here
        >
          {(countryItem) => (
            <SelectItem
              onClick={() => {
                setSelectedCountry(countryItem); // Set both name and code when selected
                setCountry(countryItem.code); // Update the country code
              }}
              key={countryItem.code}
              startContent={
                <span className="text-[28px]">{countryItem.emoji}</span>
              }
            >
              {countryItem.name}
            </SelectItem>
          )}
        </Select>

        <div className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] flex gap-2 items-center">
          <span className="text-[26px]">{selectedCountry.emoji}</span>
          <span className="">{selectedCountry.dial_code}</span> -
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
          aria-label="Select gender"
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
          <SelectItem key={0}> Male </SelectItem>
          <SelectItem key={1}> Female </SelectItem>
        </Select>

        <CustomBT title="Update" onclick={handleUpdate} />
        {/* Notification Message */}
        {isMessageVisible && (
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-lg shadow-md">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
