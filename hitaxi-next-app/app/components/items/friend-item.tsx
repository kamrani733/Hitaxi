'use client';

import Image from 'next/image';
import DynamicSvgImage from '../profile/dynamic-svg-image';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

type FriendObjType = {
  id: number;
  name: string;
  phoneNumber: string;
  img: string;
  isInvited?: boolean | undefined;
};

export default function FriendItem({ id, name, phoneNumber, img, isInvited }: FriendObjType) {
  const [isSelected, setIsSelected] = useState<boolean | undefined>(isInvited);
  const { t } = useTranslation('profile');

  const InviteHandler = () => {
    setIsSelected(!isSelected);
  };

  return (
    <div className="flex justify-between h-[60px] items-center">
      <div className="flex items-center gap-[20px]">
        <Image
          src={`/img/friends/${img}`}
          width={60}
          height={60}
          className="rounded-full"
          alt={t('Friend image')}
          quality={100}
        />
        <div className="flex flex-col gap-[4px]">
          <span className="text-[18px] font-[700]">{name}</span>
          <span className=" dark:text-[#E0E0E0] text-[#616161] text-[14px] font-[500] w-fit">{phoneNumber}</span>
        </div>
      </div>
      {isSelected ? (
        <button
          onClick={InviteHandler}
          className="w-[70px] h-[32px] text-primary border-2 border-primary rounded-[100px] text-[14px] hover:scale-105 transition-all"
        >
          {t('Invited')}
        </button>
      ) : (
        <button
          onClick={InviteHandler}
          className="w-[70px] h-[32px] text-dark3 bg-primary rounded-[100px] text-[14px] hover:scale-105 transition-all"
        >
          {t('Invite')}
        </button>
      )}
    </div>
  );
}
