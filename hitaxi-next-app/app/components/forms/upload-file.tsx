import { useState, useRef } from 'react';
import Image from 'next/image';

type Props = {
  name?: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  errors?: string;
  readOnly?: boolean;
  placeholder?: string;

};

export default function UploadFile({ name, value, onChange, onBlur, errors, readOnly , placeholder }: Props): JSX.Element {
  const [avatar, setAvatar] = useState<string>(value ?? '/svg/avatar-icon.svg');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleEditClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        onChange?.(base64);
        setAvatar(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative flex justify-center w-full">
      <div className="flex flex-col items-center justify-center w-full">
        <div
        onClick={handleEditClick}
          className={`flex relative h-12 cursor-pointer   flex-row items-center justify-start space-x-3 py-3 px-5 bg-light2 dark:bg-dark2 rounded-xl w-full text-gray-900 dark:text-white ${errors ? 'border-red-500 border-[1px]' : ''}`}
        >
           <span className="font-semibold text-sm font-urbanist text-gray-900 dark:text-white "> {placeholder}</span>
          <button type="button" className="absolute top-[6px] right-1 rounded-full" >
            <Image src="/svg/edit-icon.svg" alt="Avatar" width={35} height={35} />
          </button>
        </div>
        {errors && <p className="text-red-500">{errors}</p>}
        <input ref={fileInputRef} className="hidden" type="file" accept="image/*" onChange={handleFileChange} />
      </div>
    </div>
  );
}
