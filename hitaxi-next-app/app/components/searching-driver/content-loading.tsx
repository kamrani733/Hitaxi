import React from 'react';
import SVG1 from '@/public/svg/searching/svg01.svg';
import SVG2 from '@/public/svg/searching/svg02.svg';
import SVG3 from '@/public/svg/searching/svg03.svg';

import Image from 'next/image';

export default function ContentLoading() {
  return (
    <div className="relative">
      <SVG1 className="absolute left-0 right-0 bottom-0 top-0 m-auto animate-spin-infinite" />
      <SVG2 className="absolute left-0 right-0 bottom-0 top-0 m-auto animate-spin-infinite-reverse" />
      <SVG3 className="absolute left-0 right-0 bottom-0 top-0 m-auto animate-spin-infinite" />
      <Image
        className="rounded-full absolute left-0 right-0 bottom-0 top-0 m-auto"
        src="/img/profile-image.png"
        width={70}
        height={70}
        alt="profile image"
      />
    </div>
  );
}
