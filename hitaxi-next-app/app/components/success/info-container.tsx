'use client';

import Successlicon from '@/public/svg/driver/succesc.svg';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';

export default function Container({title, description}: {title: string, description: string}) {
  const { t } = useTranslation(['auth']);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  return (
    <div className="flex flex-col items-center py-5 sm:py-10 h-full">
      <div className='bg-dark2 flex flex-col items-center justify-center p-5 w-3/5 py-20 pb-28 rounded-2xl  m-auto'>
      <Successlicon />
        <div className=' text-primary  font-bold text-2xl py-5 pt-10'>
          {isClient ? t('status.infoContainer.title', {defaultValue: title}) : title}
        </div>
        <div className=" text-center">
          {isClient ? t('status.infoContainer.description', {defaultValue: description}) : description}
        </div>
      </div>
    </div>
  );
} 