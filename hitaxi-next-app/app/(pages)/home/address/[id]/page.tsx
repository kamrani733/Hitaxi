'use client';

import { useParams } from 'next/navigation';

export default function AddressPage() {
  const params = useParams<{ editProjectId: string }>();

  // `params` -> { editProjectId: '669120f48be2051c82f359c3' }
  console.log(params);

  return <div>Address</div>;
}
