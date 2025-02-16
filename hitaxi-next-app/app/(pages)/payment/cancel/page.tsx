'use client';

import { useRouter } from 'next/navigation';

export default function Page(): JSX.Element {
  const router = useRouter();

  const handleRedirectToHome = () => {
    router.push('/profile');
  };

  return (
    <div className="flex h-screen bg-dark1 text-white flex-col items-center justify-center">
      <p className="p-4 text-xl font-extrabold">The Transaction has been Canceled.</p>
      <button
        onClick={() => handleRedirectToHome()} // Change '/home' to '/profile' if needed
        className="mt-6 px-6 py-3 bg-primary text-black1 font-semibold text-lg rounded-full shadow-lg"
      >
        Go to Profile
      </button>
    </div>
  );
}
