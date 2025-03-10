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
      <h1 className="mt-[12px] text-[24px] font-[700]">{fullName}</h1>
      <h2 className="mt-[8px] text-[14px]">{phoneNumber}</h2>
    </div>
  );
}
