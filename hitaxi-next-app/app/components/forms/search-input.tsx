'use client';

import { useRef, useEffect } from 'react';
import { SearchIcon, SliderIcon } from '../svgs';
import { useTranslation } from 'react-i18next';

type Props = {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onSubmit: () => void; // Handle search submission
  errors?: string;
};

export default function SearchInput({
  value,
  placeholder = 'Search...',
  onChange,
  onFocus,
  onBlur,
  onSubmit, // Submit handler for search
  errors,
}: Props): JSX.Element {
  const { t } = useTranslation('home');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return (
    <form
      className="w-full mx-auto max-w-screen-sm"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <label htmlFor="default-search" className="mb-2 text-sm font-medium dark:text-light1 sr-only"></label>
      <div className="relative">
        <button
          className="absolute inset-y-0 left-3 flex items-center cursor-pointer"
          onClick={onSubmit} // Handle SearchIcon click to submit
        >
          <SearchIcon className="text-primary w-6 h-6" />
        </button>

        <input
          ref={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          type="text"
          id="default-search"
          className="block w-full p-4 ps-12 text-sm text-gray-900 border border-gray-300 rounded-lg 
            bg-primary/20 focus:bg-primary/10 hover:bg-primary/10
            focus:outline-none focus:border-primary hover:border-primary 
            dark:bg-dark1 dark:text-white dark:border-gray-600 dark:focus:border-primary 
            dark:hover:border-primary"
          placeholder={t(placeholder)}
          required
        />

        <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
          <SliderIcon className="text-primary w-4 h-4" />
        </span>
      </div>
      {errors && <p className="text-red-500">{t(errors)}</p>}
    </form>
  );
}
