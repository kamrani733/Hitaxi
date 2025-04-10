'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { exceptedRoutes } from '@/app/config/excepted-routes';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const { status } = useGetUser();

  useEffect(() => {
    if (!exceptedRoutes.some((route) => pathname.includes(route))) {
      if (status === 'success') {
        setIsAuthenticated(true);
      } else if (status === 'error') {
        pathname === '/' ? router.push('/welcome') : router.push('login');
      }
    } else {
      setIsAuthenticated(true);
    }
  }, [pathname, router, status]);

  if (isAuthenticated == false) {
    return (
      <div className="text-light1 font-bold text-3xl bg-dark1 h-screen w-full max-w-screen-sm flex items-center justify-center">
        Loading...
      </div>
    );
  } else {
    return <>{children}</>;
  }
}
