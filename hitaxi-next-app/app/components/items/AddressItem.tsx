// components/CallItem.js
'use client';

import { ClockIcon } from '../svgs';
type Props = {
  name: string;
  distance: string;
  description: string;
};
export default function AddressItem({
  name,
  distance,
  description,
}: Props): JSX.Element {
  return (
    <div className="flex w-full items-center justify-between py-2">
      <div className="flex items-center space-x-4">
        <ClockIcon className="text-dark6 w-5 h-5" />
        <div className="flex flex-col items-start ">
          <p className="text-mds dark:text-light1">{name}</p>
          <p className="text-smx dark:text-dark7">{description}</p>
        </div>
      </div>
      <p className="text-sml dark:text-light1">{distance} km</p>
    </div>
  );
}
