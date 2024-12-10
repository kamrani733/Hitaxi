'use client';

import { MockMap } from '../svgs';

export default function TripLiveMap() {
  return (
    <div className="flex flex-col w-full items-center gap-2">
      <MockMap className="" />
      <button className="bg-primary text-smx py-1 text-dark1 rounded-full w-full px-2">
        Track Driver
      </button>
    </div>
  );
}
