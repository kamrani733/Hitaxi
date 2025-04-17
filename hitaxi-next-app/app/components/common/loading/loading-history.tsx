'use client';

import { Spinner } from '@heroui/react';
import React from 'react';
import { useTranslation } from 'react-i18next';

export default function LoadingHistory({ title }: { title?: string }) {
  const { t } = useTranslation('others');
  return (
    <div className="flex justify-center items-center mt-20">
      <div className="flex gap-5 items-center ">
        <p>{title ? title : t('Loading History')}</p>
        <Spinner />
      </div>
    </div>
  );
}
