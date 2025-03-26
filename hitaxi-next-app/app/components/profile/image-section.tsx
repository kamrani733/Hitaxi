'use client';

import EditButton from '@/public/svg/profile-edit-button.svg';
import Image from 'next/image';
import ImageUploader from './upload-image';
import { useState } from 'react';
import { useDisclosure } from '@heroui/modal';

interface PropType {
  fullName: string;
  phoneNumber: string;
  imageAddress: string;
}

export default function ImageSection({ fullName, phoneNumber, imageAddress }: PropType) {
  const [preview, setPreview] = useState<string | null>(null);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <div className="h-fit flex flex-col items-center">
      <div className="flex items-center gap-4">
        <div className="w-[120px] h-[120px] rounded-full relative">
          <EditButton
            className="absolute right-0 bottom-0 cursor-pointer hover:scale-105 transition-all"
            onClick={onOpen}
          />

          {preview ? (
            <Image
              className="rounded-full min-w-[120px] min-h-[120px] max-w-[120px] max-h-[120px] object-cover"
              src={preview}
              alt="your profile image"
              quality={80}
              width={120}
              height={120}
            />
          ) : (
            <>
              {imageAddress === '' ? (
                <span className="bg-gray-500 rounded-full w-[120px] h-[120px] block"></span>
              ) : (
                <Image
                  className="rounded-full min-w-[120px] min-h-[120px] max-w-[120px] max-h-[120px] object-cover"
                  src={imageAddress}
                  alt="your profile image"
                  quality={80}
                  width={120}
                  height={120}
                />
              )}
            </>
          )}
        </div>
      </div>
      <ImageUploader
        preview={preview}
        setPreview={setPreview}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onOpen={onOpen}
      />
      <h1 className="mt-[12px] text-[24px] font-[700]">{fullName}</h1>
      <h2 className="mt-[8px] text-[14px]">{phoneNumber}</h2>
    </div>
  );
}
