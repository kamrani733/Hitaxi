import { useState } from 'react';

type Props = {
  className?: string;
  label?: string;
  name?: string;
  value?: string;
  placeholder?: string;
  placeholderValue?: any;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  errors?: string;
};

export default function DateInput({
  className,
  name,
  value,
  placeholder = 'Date of Birth',
  onChange,
  onBlur,
  errors,
}: Props): JSX.Element {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`flex flex-col w-full ${className}`}>
      <input
        type={isFocused ? 'date' : 'text'}
        name={name}
        value={value}
        placeholder={isFocused ? '' : placeholder}
        className={`w-full p-3 rounded-lg bg-light0 dark:text-light0 text-dark1 dark:bg-dark2 outline-none focus:border-none ${
          errors ? 'border border-red-500' : 'border-none focus:ring-0'
        }`}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur && onBlur(e);
        }}
        onChange={onChange}
      />
      {errors && <span className="text-red-500 text-sm">{errors}</span>}
    </div>
  );
}
