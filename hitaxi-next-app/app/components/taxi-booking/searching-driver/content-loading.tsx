'use client';

import SVG1 from '@/public/svg/searching/svg01.svg';
import SVG2 from '@/public/svg/searching/svg02.svg';
import SVG3 from '@/public/svg/searching/svg03.svg';

import React, { useState } from 'react';
import AvatarImg from '../../common/avatar-img';
import { isValidUrl } from '@/app/config/validation';
interface ContentLoadingProps {
  profileImageUrl?: string;
}

export default function ContentLoading({ profileImageUrl }: ContentLoadingProps) {
  return (
    <div className="relative">
      <SVG1 className="absolute left-0 right-0 bottom-0 top-0 m-auto animate-spin-infinite" />
      <SVG2 className="absolute left-0 right-0 bottom-0 top-0 m-auto animate-spin-infinite-reverse" />
      <SVG3 className="absolute left-0 right-0 bottom-0 top-0 m-auto animate-spin-infinite" />
      <AvatarImg
        extraClasses="rounded-full absolute left-0 right-0 bottom-0 top-0 m-auto"
        src={profileImageUrl && isValidUrl(profileImageUrl) ? profileImageUrl : '/img/profile-image.png'}
        width={70}
        height={70}
        alt="profile image"
      />
    </div>
  );
}
