import { Spinner } from '@nextui-org/react';
import React from 'react';

export default function LoadingHistory() {
  return (
    <div className="flex justify-center items-center mt-20">
      <div className="flex gap-5 items-center ">
        <p>Loading History </p>
        <Spinner />
      </div>
    </div>
  );
}
