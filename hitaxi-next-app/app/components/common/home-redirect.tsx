'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HomeRedirect({ children }: { children: React.ReactNode }): JSX.Element | null {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const isDriver = localStorage.getItem('isDriver');
    if (isDriver === 'true') {
      router.replace('/driver-home');
    } else {
      setIsLoading(false);
    }
  }, [router]);

  if (isLoading) return null;
  return <>{children}</>;
}
