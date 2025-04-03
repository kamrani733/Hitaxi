// app/components/AuthRedirect.tsx
'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const AuthRedirect = () => {
  const router = useRouter();

  useEffect(() => {
    // If you need to perform a redirect after authentication failure, do it here
    router.push('/login/pwd');
  }, [router]);

  return null; // This is an invisible component that just redirects the user.
};

export default AuthRedirect;
