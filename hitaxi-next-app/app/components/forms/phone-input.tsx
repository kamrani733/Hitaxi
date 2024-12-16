import EmailIcon from '@/public/svg/email-icon.svg';
import { useState } from 'react';
import 'react-phone-input-2/lib/bootstrap.css'; // Keep this for basic styles
import PhoneInput from 'react-phone-input-2';

type Props = {
  className?: string;
  name?: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  errors?: string;
};

export default function PhoneNumberInput({
  className,
  name,
  value,
  onChange,
  onBlur,
  errors,
}: Props): JSX.Element {
  const [phoneNumber, setPhoneNumber] = useState<string>(value ?? '');

  const handlePhoneChange = (value?: string) => {
    setPhoneNumber(value ?? '');
    onChange?.(value ?? '');
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div
        className={`flex flex-row items-center justify-start space-x-3 px-1  rounded-xl w-full bg-light0  text-dark1 dark:bg-dark2 outline-none dark:text-light0 ${
          errors ? 'border-red-500 border-[1px]' : ''
        }`}
      >
        <PhoneInput
          country={'eg'}
          enableSearch={true}
          placeholder="Phone Number"
          value={phoneNumber}
          onChange={handlePhoneChange}
          onBlur={onBlur}
          inputClass="phone-input" // Apply input-specific styles
          dropdownClass="phone-input-dropdown" // Apply dropdown-specific styles
          containerClass="phone-container"
          inputStyle={{
            borderRadius: '8px',
            color: '#ffff', // Text color
            backgroundColor: '#0000',
            border: 'none', // Remove border
            outline: 'none', // Remove focus outline
          }}
        />
      </div>
    </div>
  );
}
