'use client';

import EditButton from '@/public/svg/profile-edit-button.svg';
import Image from 'next/image';

interface PropType {
  fullName: string;
  phoneNumber: string;
  imageAddress: string;
}

export default function ImageSection({ fullName, phoneNumber, imageAddress }: PropType) {
  return (
    <div className="h-fit flex flex-col items-center">
      <div className="flex items-center gap-4">
        <div className="w-[120px] h-[120px] rounded-full relative">
          <EditButton className="absolute right-0 bottom-0 cursor-pointer hover:scale-105 transition-all" />
          {imageAddress === '' ? (
            <span className="bg-gray-500 rounded-full w-[120px] h-[120px] block"></span>
          ) : (
            <Image
              className="rounded-full"
              src={imageAddress}
              alt="your profile image"
              quality={80}
              width={120}
              height={120}
            />
          )}
        </div>
        <label
          className="flex flex-col items-center justify-center w-[120px] h-[120px] border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 relative overflow-hidden"
          onClick={() => {
            const input = document.getElementById('file-upload') as HTMLInputElement;
            input?.click();
          }}
        >
          <input
            id="file-upload"
            type="file"
            className="hidden"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                  const preview = document.getElementById('preview') as HTMLImageElement;
                  if (preview && e.target?.result) {
                    preview.src = e.target.result as string;
                    preview.style.display = 'block';
                    const uploadIcon = document.getElementById('upload-icon');
                    if (uploadIcon) uploadIcon.style.display = 'none';
                  }
                };
                reader.readAsDataURL(file);
              }
            }}
          />
          <div id="upload-icon" className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg
              className="w-8 h-8 mb-4 text-gray-500"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 16"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
              />
            </svg>
            <p className="text-sm text-gray-500">Upload photo</p>
          </div>
          <img
            id="preview"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ display: 'none' }}
            alt="Preview"
          />
        </label>
      </div>
      <h1 className="mt-[12px] text-[24px] font-[700]">{fullName}</h1>
      <h2 className="mt-[8px] text-[14px]">{phoneNumber}</h2>
    </div>
  );
}
