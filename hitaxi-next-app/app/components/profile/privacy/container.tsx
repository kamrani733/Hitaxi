'use client';

import React from 'react';
import { Item } from './item';
import useGetPrivacy from '@/app/core/services/hooks/profile/useGetPrivacy';
import { PrivacySkeleton } from './privacy-skeleton';
import { useTranslation } from 'react-i18next';

type PrivacyType = {
  id: string;
  title: string;
  text: string;
};

export default function Container() {
  const { Privacies, isLoading } = useGetPrivacy();
  const { t } = useTranslation('profile');
  const Skeletons = [1, 2, 3, 4];

  return (
    <div className="flex flex-col gap-[24px] mt-[24px]">
      {isLoading
        ? Skeletons.map((item, index) => (
            <div key={index}>
              <PrivacySkeleton />
            </div>
          ))
        : Privacies &&
          Privacies.data.map((item: PrivacyType, index: any) => (
            <Item key={item.id} question={item.title} answer={item.text} index={index} />
          ))}
    </div>
  );
}
