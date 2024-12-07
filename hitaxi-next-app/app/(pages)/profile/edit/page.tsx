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
import CustomBT from '@/app/components/Button/CustomBT';
import { useEditProfile } from '@/app/hooks/useEditProfile';

// data:
import Countries from '@/app/data/countries.json';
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
  const { User } = useGetUser();
  const [name, setName] = useState<string>(
    User.fullName ? User.fullName : 'not found'
  );
  const [lastName, setLastName] = useState<string>(
    User.fullName ? User.userName : 'not found'
  );
  const [mail, setMail] = useState<string>(
    User.fullName ? User.email : 'not found'
  );
  const [phoneNumber, setPhoneNumber] = useState<string>('111 467 378 399');
  const [gender, setGender] = useState<Selection>(
    new Set([`${User.gender === 'Female' ? '1' : '0'}`])
  );
  const [isShowCalendar, setIsShowCalendar] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<DateValue | undefined>(
    parseDate(User.dateOfBirth)
  );
  const [isMessageVisible, setIsMessageVisible] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState<Country>(
    Countries[Countries.findIndex((item) => item.name === User.country)]
  );
  const [country] = useState<Selection>(new Set([User.country]));
  const [message, setMessage] = useState<string>('');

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

  /* useEffect(() => {
    console.log(gender);
  }, []); */

  const handleUpdate = async () => {
    try {
      const genderValue = Array.from(gender)[0] as string;
      mutate(
        {
          email: mail,
          firstName: name,
          lastName,
          profileImageUrl: '',
          gender: genderValue === '1' ? 'Male' : 'Female',
          phoneNumber,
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
          items={Countries}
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
          selectedKeys={country}
        >
          {(Countries) => (
            <SelectItem
              onClick={() => {
                setSelectedCountry(Countries);
              }}
              key={Countries.name}
              startContent={
                <span className="text-[28px]">{Countries.emoji}</span>
              }
            >
              {Countries.name}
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
