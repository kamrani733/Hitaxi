import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useUploadLicence } from '@/app/core/services/hooks/driver/useUploadLicence';

type Props = {
  name?: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  errors?: string;
  readOnly?: boolean;
  placeholder?: string;
  type: 'pdf' | 'img';
};

export default function UploadFile({
  type,
  name,
  value,
  onChange,
  onBlur,
  errors,
  readOnly,
  placeholder,
}: Props): JSX.Element {
  const [avatar, setAvatar] = useState<string>(value ?? '/svg/avatar-icon.svg');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { mutate: UploadLicence, data } = useUploadLicence();

  const handleEditClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const formData = new FormData();
      formData.append('files', file);
      UploadLicence(formData);
    }
  };

  useEffect(() => {
    if (onChange && data) {
      type === 'img' && onChange(data.imageUrl);
      type === 'pdf' && onChange(data.pdfUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, type]);

  return (
    <div className="relative flex justify-center w-full">
      <div className="flex flex-col items-center  w-full">
        <div
          onClick={handleEditClick}
          className={`flex relative h-12 cursor-pointer   flex-row items-center justify-start space-x-3 py-3 px-5 bg-light2 dark:bg-dark2 rounded-xl w-full text-gray-900 dark:text-white ${errors ? 'border-red-500 border-[1px]' : ''}`}
        >
          <span className="font-semibold text-sm font-urbanist text-gray-900 dark:text-dark6 ">
            {fileInputRef.current?.value ? fileInputRef.current?.value : placeholder}
          </span>
          <button type="button" className="absolute top-[6px] right-1 rounded-full">
            <Image src="/svg/edit-icon.svg" alt="Avatar" width={35} height={35} />
          </button>
        </div>
        {errors && <p className="text-red-500 mt-2">{errors}</p>}
        <input
          ref={fileInputRef}
          className="hidden"
          type="file"
          accept={type === 'img' ? 'image/*' : '.pdf'}
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}
