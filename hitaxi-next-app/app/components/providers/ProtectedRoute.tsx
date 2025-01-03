'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { getItem } from '../../core/utils/storage.service';
import { ApiRoutes } from '@/app/core/services/api-routs';
import http from '@/app/core/services/interceptor/index.interceptor';

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [UserStatus, setUserStatus] = useState<Number>(0);
  const [error, setError] = useState<string | null>(null); // Track error

  const GetUserStatus = async () => {
    try {
      const response = await http.get(ApiRoutes.getUser);
      setUserStatus(response.status);
      setError(null); // Clear any previous errors on success
    } catch (err: any) {
      setError(err.message || 'Network or server error');
      setUserStatus(0); // Ensure userStatus is reset
    }
  };

  useEffect(() => {
    GetUserStatus();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isAuthenticated === null) {
        router.push('/login'); // Redirect to login if still loading after 5 seconds
      }
    }, 5000); // 5 seconds timeout

    return () => clearTimeout(timeout); // Cleanup timeout on component unmount or re-run
  }, [isAuthenticated, router]);

  useEffect(() => {
    const token = getItem('token');
    setIsAuthenticated(!!token);

    if (!token || UserStatus === 401) {
      if (pathname === '/') {
        router.push('/welcome');
      } else if (
        !['login', 'signup', 'splash', 'welcome', 'carousel', 'swagger'].some(
          (route) => pathname.includes(route)
        )
      ) {
        router.push('/login');
      }
    }
  }, [UserStatus, pathname, router]);

  if (isAuthenticated === null) {
    return (
      <div className="text-light1 font-bold text-3xl bg-dark1 h-screen w-full max-w-screen-sm flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return <>{children}</>;
}
