'use client';

import { ClockIcon } from '../svgs';
import { useRouter } from 'next/navigation';

type Props = {
  id: string; // Add id as a prop
  name: string;
  distance: string;
  description: string;
};

export default function AddressItem({
  id,
  name,
  distance,
  description,
}: Props): JSX.Element {
  const router = useRouter();

  // Function to handle click event and navigate to another page with the id
  const handleNavigate = () => {
    router.push(`/home/address/${id}`);
  };

  return (
    <div
      className="flex w-full items-center justify-between py-2 cursor-pointer"
      onClick={handleNavigate}
    >
      <div className="flex items-center space-x-4">
        <ClockIcon className="text-dark6 w-5 h-5" />
        <div className="flex flex-col items-start">
          <p className="text-mds dark:text-light1">{name}</p>
          <p className="text-smx dark:text-dark7">{description}</p>
        </div>
      </div>
      <p className="text-sml dark:text-light1">{distance} km</p>
    </div>
  );
}
