'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HomeRedirect({ children }: { children: React.ReactNode }): JSX.Element | null {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Do the localStorage check
    const isDriver = localStorage.getItem('isDriver');
    if (isDriver === 'true') {
      // Redirect immediately if user is a driver.
      router.replace('/driver-home');
    } else {
      // Otherwise, we're done checking.
      setIsLoading(false);
    }
  }, [router]);

  // While checking (or if redirecting), render nothing (or a spinner)
  if (isLoading) return null;
  return <>{children}</>;
}
