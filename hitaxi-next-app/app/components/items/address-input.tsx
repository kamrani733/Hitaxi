import React, { useState, useEffect } from 'react';
import GoogleMapsService from '@/app/core/services/GoogleMapsService';
import { LocationPointerGray, LocationGray } from '../svgs';

type AddressInputProps = {
  value: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const AddressInput = ({ value, placeholder, onChange }: AddressInputProps) => {
  return (
    <div className="flex bg-dark3 items-center p-3 rounded-md w-full">
      <input
        type="text"
        className="dark:text-light1 bg-transparent rounded-l-md w-full text-xs focus:outline-none"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {placeholder === 'From' ? <LocationPointerGray /> : <LocationGray />}
    </div>
  );
};

export default AddressInput;
