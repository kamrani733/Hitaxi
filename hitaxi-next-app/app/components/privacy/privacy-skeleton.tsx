import { Skeleton } from '@nextui-org/react';
import React from 'react';

export function PrivacySkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-row gap-2 items-center">
        <Skeleton className="w-3 h-3 rounded-full" />
        <Skeleton className="w-[40%] h-3 rounded-[5px]" />
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="w-full h-2 rounded-full" />
        <Skeleton className="w-full h-2 rounded-full" />
        <Skeleton className="w-full h-2 rounded-full" />
        <Skeleton className="w-full h-2 rounded-full" />
      </div>
    </div>
  );
}
