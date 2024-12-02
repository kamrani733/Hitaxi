'use client';
import BackNav from '@/app/components/navbars/back-nav';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';

type Offer = {
  icon: string;
  title: string;
  description: string;
};

export default function SelectCar() {
  const params = useParams();
  const router = useRouter();

  // Function to handle back navigation
  const handleBack = () => {
    router.push('/home'); // Navigate back to the home page
  };

  return (
    <div className="max-w-screen-sm w-full flex flex-col gap-y-4 items-center">
      <BackNav headerName="Special Offers" onClick={handleBack} />
    </div>
  );
}
