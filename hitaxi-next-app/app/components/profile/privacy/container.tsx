'use client';

import React from 'react';
import { Item } from './item';
import Data from '@/app/config/mock/Privacy.json';
import useGetPrivacy from '@/app/hooks/useGetPrivacy';
import { Skeleton } from '@nextui-org/react';
import { PrivacySkeleton } from './privacy-skeleton';

type PrivacyType = {
  id: string;
  title: string;
  text: string;
};

export default function Container() {
  const { Privacies, isLoading } = useGetPrivacy();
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
            <Item
              key={item.id}
              question={item.title}
              answer={item.text}
              index={index}
            />
          ))}
    </div>
  );
}
