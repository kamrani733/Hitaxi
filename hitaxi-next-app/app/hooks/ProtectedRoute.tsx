'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { getItem } from '../core/services/common/storage.service';

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname(); // Get the current route
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isAuthenticated === null) {
        router.push('/login'); // Redirect to login if still loading after 5 seconds
      }
    }, 5000); // 5 seconds timeout

    return () => clearTimeout(timeout); // Cleanup timeout on component unmount or re-run
  }, [isAuthenticated, router]);

  useEffect(() => {
    // Check token only on the client side
    const token = getItem('token'); // Replace with your token storage key
    setIsAuthenticated(!!token);

    // Redirect logic
    if (!token) {
      if (pathname === '/') {
        router.push('/welcome'); // Redirect to /welcome if unauthenticated on root path
      } else if (
        !['login', 'signup', 'splash', 'welcome', 'carousel', 'swagger'].some(
          (route) => pathname.includes(route)
        )
      ) {
        router.push('/login'); // Redirect to login for other protected routes
      }
    }
  }, [pathname, router]);

  // Show a loading state until authentication is checked
  if (isAuthenticated === null) {
    return (
      <div className="text-light1 font-bold text-3xl bg-dark1 h-screen w-full max-w-screen-sm flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // Render children if authenticated, or unprotected routes for unauthenticated users
  return <>{children}</>;
}
