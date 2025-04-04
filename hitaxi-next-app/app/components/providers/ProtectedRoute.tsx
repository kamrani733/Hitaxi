'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { getItem } from '../../core/utils/storage.service';
import { ApiRoutes } from '@/app/core/services/api/api-routs';
import http from '@/app/core/services/interceptor/index.interceptor';
import LoadingPage from '../common/loading/loading-page';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [UserStatus, setUserStatus] = useState<Number>(0);
  const [error, setError] = useState<string | null>(null);

  const GetUserStatus = async () => {
    try {
      const response = await http.get(ApiRoutes.getUser);
      setUserStatus(response.status);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Network or server error');
      setUserStatus(0);
    }
  };

  useEffect(() => {
    GetUserStatus();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isAuthenticated === null) {
        router.push('/login');
      }
    }, 5000);

    return () => clearTimeout(timeout);
  }, [isAuthenticated, router]);

  useEffect(() => {
    const token = getItem('token');
    setIsAuthenticated(!!token);

    if (!token || UserStatus === 401) {
      if (pathname === '/') {
        router.push('/welcome');
      } else if (
        !['login', 'signup', 'splash', 'welcome', 'carousel', 'swagger'].some((route) => pathname.includes(route))
      ) {
        router.push('/login');
      }
    }
  }, [UserStatus, pathname, router]);

  if (isAuthenticated === null) {
    return <LoadingPage />;
  }

  return <>{children}</>;
}
