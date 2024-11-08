// app/home/address/[id].tsx
'use client';

import BottomButtonBar from '@/app/components/layout/bottombuttonbar';
import BackNav from '@/app/components/navbars/BackNav';
import { LocationDetail } from '@/app/components/svgs';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
export default function AddressPage() {
  const params = useParams<{ id: string }>(); // Adjusted to match your route parameter name
  const router = useRouter();
  // Function to handle back navigation
  const handleBack = () => {
    router.push('/home'); // Navigate back to the home page
  };
  const getDirection = () => {
    console.log('not implemented');
  };
  return (
    <div className="max-w-screen-sm w-full flex flex-col">
      <BackNav headerName="Location Details" onClick={handleBack} />
      <LocationDetail classsName="h-full w-full " />
      <BottomButtonBar onClick={getDirection} buttonText="Get Direction" />
    </div>
  );
}
