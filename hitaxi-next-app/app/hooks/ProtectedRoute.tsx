'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/app/hooks/AuthProvider';

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname(); // Get the current route
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(true); // State to handle loading

  useEffect(() => {
    // If the user is not authenticated and the route doesn't contain "login" or "signup", redirect to login
    if (
      !isAuthenticated() &&
      !pathname.includes('login') &&
      !pathname.includes('signup')
    ) {
      router.push('/login'); // Redirect to login if not authenticated and not a login/signup route
    } else {
      setIsLoading(false); // Stop loading when not redirecting
    }
  }, [isAuthenticated, pathname, router]);

  // If still loading, show a loading state
  if (isLoading) {
    return (
      <div className="bg-light1 dark:bg-dark1 h-screen w-full max-w-screen-sm flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // Don't render protected content if the user is not authenticated and path does not include "login" or "signup"
  if (
    !isAuthenticated() &&
    !pathname.includes('login') &&
    !pathname.includes('signup')
  ) {
    router.push('/login'); // Redirect to login
    return null;
  }

  return <>{children}</>; // Render the protected content
}
