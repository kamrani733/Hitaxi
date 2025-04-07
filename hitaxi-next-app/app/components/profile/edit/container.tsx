'use client';

import Navbar from '@/app/components/layout/navbar';
import { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import Select, { SingleValue } from 'react-select';
import countryList from 'react-select-country-list';
import { useEditProfile } from '@/app/core/services/hooks/profile/useEditProfile';
import { useRouter } from 'next/navigation';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import emojiFlags from 'emoji-flags';
import MailIcon from '@/public/svg/setting/setting-mail.svg';
import CustomBT from '@/app/components/common/Button/Custom-BT';
import { countryDialCodes } from '@/app/core/constants/country-code';
import { set } from 'lodash';
import { useTranslation } from 'react-i18next';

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
  // Error messages for each field

  const [name, setName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [mail, setMail] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [gender, setGender] = useState<any>(null); // Using react-select format
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isMessageVisible, setIsMessageVisible] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [isDarkModeOn, setIsDarkModeOn] = useState<boolean>(false);
  const [dateParts, setDateParts] = useState({ year: '', month: '', day: '' });
  const [errorMessage, setErrorMessage] = useState('');
  const { t } = useTranslation('translation');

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
      if (User.dateOfBirth) {
        const dob = new Date(User.dateOfBirth);
        setDateParts({
          year: dob.getFullYear().toString(),
          month: (dob.getMonth() + 1).toString().padStart(2, '0'),
          day: dob.getDate().toString().padStart(2, '0'),
        });
      }
      const userCountry = countryOptions.find((c) => c.value === User.country); // Fixed here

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'year' | 'month' | 'day') => {
    let value = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters

    // Limit input length
    if (field === 'year') value = value.slice(0, 4);
    if (field === 'month' || field === 'day') value = value.slice(0, 2);

    setDateParts((prev) => ({ ...prev, [field]: value }));

    // Auto-move cursor to next field
    if ((field === 'year' && value.length === 4) || (field !== 'year' && value.length === 2)) {
      const nextField = field === 'year' ? 'month' : field === 'month' ? 'day' : null;
      if (nextField) {
        document.getElementById(nextField)?.focus();
      }
    }
  };

  const validateDate = () => {
    const y = parseInt(dateParts.year, 10);
    const m = parseInt(dateParts.month, 10);
    const d = parseInt(dateParts.day, 10);

    if (y < 1900) return t('profile:invalidYear');
    if (m < 1 || m > 12) return t('profile:invalidMonth');
    if (d < 1 || d > new Date(y, m, 0).getDate()) return t('profile:invalidDay');

    return '';
  };

  const handleUpdate = async () => {
    if (!selectedCountry) {
      setMessage('Please select a country.');
      setIsMessageVisible(true);

      return;
    }

    const error = validateDate();
    if (error) {
      setErrorMessage(error);
      return;
    }
    setErrorMessage('');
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
      language: '',
      dateOfBirth: `${dateParts.year}/${dateParts.month}/${dateParts.day}`,
    });
  };

  return (
    <div className="mb-[48px]">
      <div className="flex flex-col gap-[24px]">
        <Navbar title={t('profile:Edit Profile')} titleClassName="mt-1" hasChildNode />
        {/* Full Name */}
        <input
          className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] outline-none"
          type="text"
          placeholder={t('profile:firstName')}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] outline-none"
          type="text"
          placeholder={t('profile:lastName')}
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        {/* Country Selector */}
        <Select
          placeholder={t('profile:selectCountry')}
          value={selectedCountry}
          onChange={handleCountryChange}
          options={countryOptions}
          className="w-full border-0 h-[56px] dark:bg-dark2  bg-light0 dark:text-light0  text-dark2 rounded-[12px] outline-none"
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
              color: 'inherit',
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
            placeholder={t('profile:phoneNumber')}
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </div>

        {/* Gender Selector */}
        <Select
          value={gender}
          placeholder={t('profile:gender')}
          onChange={(e) => setGender(e)}
          options={[
            { value: '0', label: t('profile:male') },
            { value: '1', label: t('profile:female') },
          ]}
          className="w-full border-0 h-[56px] dark:bg-dark2  bg-light0 dark:text-light0  text-dark2 rounded-[12px] outline-none"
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
              color: 'inherit',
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

        {/* Date of Birth Input */}
        <div className="flex flex-col gap-1">
          <div className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[15px] py-[18px] flex items-center gap-2">
            <input
              id="year"
              type="text"
              value={dateParts.year}
              onChange={(e) => handleInputChange(e, 'year')}
              placeholder={t('profile:year')}
              maxLength={4}
              className="w-14 text-center bg-transparent outline-none"
            />
            <span>/</span>
            <input
              id="month"
              type="text"
              value={dateParts.month}
              onChange={(e) => handleInputChange(e, 'month')}
              placeholder={t('profile:month')}
              maxLength={2}
              className="w-10 text-center bg-transparent outline-none"
            />
            <span>/</span>
            <input
              id="day"
              type="text"
              value={dateParts.day}
              onChange={(e) => handleInputChange(e, 'day')}
              placeholder={t('profile:day')}
              maxLength={2}
              className="w-10 text-center bg-transparent outline-none"
            />
          </div>
          {errorMessage && <span className="text-red-500 text-sm">{errorMessage}</span>}
        </div>

        {/* Email */}
        <div className="w-full h-[56px] dark:bg-dark2 bg-light0 rounded-[12px] px-[20px] py-[18px] flex items-center">
          <input
            className="flex-1 outline-none bg-transparent text-[14px]"
            type="email"
            placeholder={t('profile:email')}
            value={mail}
            onChange={(e) => setMail(e.target.value)}
          />
          <MailIcon className="dark:stroke-white stroke-black" />
        </div>
        {/* Update Button */}
        <CustomBT title={t('profile:update')} onclick={handleUpdate} />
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
