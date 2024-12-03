'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';

export default function CustomBT({
  title,
  onclick,
  link,
  className,
}: {
  title: string;
  onclick?: () => void;
  link?: string;
  className?: string;
}) {
  const { t } = useTranslation();
  return (
    <button
      onClick={onclick}
      className={`bg-primary relative w-full mt-[100px] h-[58px] flex justify-center items-center text-dark3 cursor-pointer hover:scale-[1.01] transition-all rounded-[100px] font-[700] shadow-custom ${className}`}
    >
      {t(title)}
      {link ? (
        <Link className="absolute w-full h-full top-0" href={link}></Link>
      ) : null}
    </button>
  );
}
