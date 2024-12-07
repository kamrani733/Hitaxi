'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/app/hooks/AuthProvider';
import { getItem } from '../services/common/storage.service';

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname(); // Get the current route
  const router = useRouter();
  const token = getItem('token'); // assuming 'authToken' is the key for your token

  const [isLoading, setIsLoading] = useState(true); // State to handle loading

  useEffect(() => {
    // If the user is not authenticated and on the root path ('/'), redirect to /welcome
    if (!token && pathname === '/') {
      router.push('/welcome'); // Redirect to /welcome if the user is not authenticated and on the root path
    }
    // If the user is not authenticated and the route doesn't contain "login", "signup", or "splash", redirect to login
    else if (
      !token &&
      !pathname.includes('login') &&
      !pathname.includes('signup') &&
      !pathname.includes('splash') &&
      !pathname.includes('welcome') &&
      !pathname.includes('carousel')
    ) {
      router.push('/login'); // Redirect to login if not authenticated and not a login/signup/splash route
    } else {
      setIsLoading(false); // Stop loading when not redirecting
    }
  }, [token, pathname, router]);

  // If still loading, show a loading state
  if (isLoading) {
    return (
      <div className="bg-light1 font-bold text-3xl dark:bg-dark1 h-screen w-full max-w-screen-sm flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // Don't render protected content if the user is not authenticated and path does not include "login", "signup"
  if (
    !token &&
    !pathname.includes('login') &&
    !pathname.includes('signup') &&
    !pathname.includes('splash') &&
    !pathname.includes('welcome') &&
    !pathname.includes('carousel')
  ) {
    router.push('/login'); // Redirect to login if user is not authenticated
    return null;
  }

  return <>{children}</>; // Render the protected content
}
