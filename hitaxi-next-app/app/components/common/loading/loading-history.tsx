import { Spinner } from '@heroui/react';
import React from 'react';

export default function LoadingHistory({ title }: { title?: string }) {
  return (
    <div className="flex justify-center items-center mt-20">
      <div className="flex gap-5 items-center ">
        <p>{title ? title : 'Loading History'}</p>
        <Spinner />
      </div>
    </div>
  );
}
