'use client';

import BackNav from '@/app/components/navbars/back-nav';
import { useRouter } from 'next/navigation';

export default function Container() {
  const router = useRouter();

  const handleBack = () => {
    router.push('/home');
  };

  return (
    <div className="max-w-screen-sm w-full flex flex-col gap-y-4 items-center">
      <BackNav headerName="Special Offers" onClick={handleBack} />
    </div>
  );
}
