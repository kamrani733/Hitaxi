// app/home/address/[id].tsx
'use client';

import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';

export default function AddressPage() {
  const params = useParams<{ id: string }>(); // Adjusted to match your route parameter name
  const router = useRouter();

  // Log the params to see the address ID
  console.log(params);

  // Function to handle back navigation
  const handleBack = () => {
    router.push('/home'); // Navigate back to the home page
  };

  return (
    <div className="max-w-screen-sm w-full">
      <button onClick={handleBack}>{'<'}</button> {/* Back button */}
      <h1>Address Page</h1>
      <p>Address ID: {params.id}</p> {/* Displaying the address ID */}
    </div>
  );
}
