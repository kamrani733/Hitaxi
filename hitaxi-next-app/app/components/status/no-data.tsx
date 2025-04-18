'use client';
import { NoDataIcon } from '../svgs';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';

export default function NoData() {
  const { t } = useTranslation(['auth']);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  return (
    <div className="flex text-white text-center flex-col items-center justify-center">
      <NoDataIcon />
      <p className="p-3 text-sm font-bold">
        {isClient ? t('status.noData.title') : "You have no active taxi booking"}
      </p>
      <p className="text-xs p-3">
        {isClient ? t('status.noData.description') : "You don't have an active taxi booking at this time"}
      </p>
    </div>
  );
}
