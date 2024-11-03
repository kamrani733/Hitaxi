import EmailIcon from "@/public/svg/email-icon.svg";
import { useState } from "react";
import 'react-phone-input-2/lib/bootstrap.css'
import PhoneInput from 'react-phone-input-2'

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

  const [phoneNumber, setPhoneNumber] = useState<string>(value??"");

  const handlePhoneChange = (value?: string) => {
    setPhoneNumber(value ?? "");
    onChange?.(value ?? "");
  };

  const formatPhoneNumber = (phoneNumber: string) => {
    return phoneNumber
      .replace(/\D/g, '') // Remove all non-digit characters
      .replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3') // Format with dashes
      .substring(0, 12); // Limit to 12 characters
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
        <div className={`flex flex-row items-center justify-start space-x-3 py-3 px-5 dark:bg-dark2 rounded-xl w-full text-gray-900 dark:text-white ${errors?"border-red-500 border-[1px]": ""}`}>
        <PhoneInput 
          country={"eg"}
          enableSearch={true}
          placeholder="Phone Number"
          value={phoneNumber}
          onChange={handlePhoneChange} // Use handlePhoneChange instead of setting directly
          onBlur={onBlur}
        />
        </div>
    </div>
  );
}
