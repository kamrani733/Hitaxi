// components/AddressInput.tsx
import React from 'react';
import { LocationPointerGray, LocationGray } from '../svgs';

interface AddressInputProps {
  id: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const AddressInput: React.FC<AddressInputProps> = ({
  id,
  placeholder,
  value,
  onChange,
}) => {
  return (
    <div className="flex bg-dark3 items-center p-3 rounded-md w-full">
      <input
        type="text"
        id={id}
        className="dark:text-light1 bg-transparent rounded-l-md w-full text-xs focus:outline-none"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {id === 'From' ? <LocationPointerGray /> : <LocationGray />}
    </div>
  );
};

export default AddressInput;
