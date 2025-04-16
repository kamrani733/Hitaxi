'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';

export const ContactItem = ({
  title,
  icon,
  link,
}: {
  title: string;
  icon: JSX.Element;
  link: string;
}) => {
  const { t } = useTranslation('profile');
  
  // If the title matches a translation key, use the translated value
  const translatedTitle = t(title) !== title ? t(title) : title;
  
  return (
    <div
      className={`w-full relative rounded-[20px] px-[24px] overflow-hidden shadow-customLight dark:shadow-none dark:bg-dark2 bg-[#FFFFFF] flex justify-start items-center gap-[16px] transition-all py-[24px] cursor-pointer`}
    >
      {icon}
      <h3 className="text-[18px]">{translatedTitle}</h3>
      <Link className="absolute top-0 w-full h-full" href={link}></Link>
    </div>
  );
};
