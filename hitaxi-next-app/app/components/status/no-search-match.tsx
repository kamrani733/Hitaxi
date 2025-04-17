'use client';
import { SearchNotFound } from '../svgs';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';

export default function NoSearchMatch(): JSX.Element {
  const { t } = useTranslation(['auth']);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  return (
    <div className="flex text-white text-center flex-col items-center justify-center">
      <SearchNotFound />
      <p className="p-3 text-sm font-bold">
        {isClient ? t('status.noSearchMatch.title') : "Not Found"}
      </p>
      <p className="text-xs p-3">
        {isClient ? t('status.noSearchMatch.description') : 
          "Sorry. the keyword you entered cannot be found. please check again or serach with another keyword"}
      </p>
    </div>
  );
}
