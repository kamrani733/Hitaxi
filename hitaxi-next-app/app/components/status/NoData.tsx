// Home.tsx

'use client';
import { NoDataIcon } from '../svgs';

export default function NoData() {
  return (
    <div
      className="flex text-white text-center flex-col items-center justify-center"
      // Add your image path here
    >
      <NoDataIcon />
      <p className="p-3 text-sm font-bold">You have no active taxi booking</p>
      <p className="text-xs p-3">
        You don&apos;t have an active taxi booking at this time
      </p>
    </div>
  );
}
