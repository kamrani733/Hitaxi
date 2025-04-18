'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { exceptedRoutes } from '@/app/config/excepted-routes';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/lib/store';
import { useDispatch } from 'react-redux';
import { setLoggedRecently } from '@/app/lib/features/authSlice';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isLoggedRecently } = useSelector((state: RootState) => state.auth);
  const { t } = useTranslation(['auth']);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isClient, setIsClient] = useState<boolean>(false);
  const { status } = useGetUser();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!exceptedRoutes.some((route) => pathname.includes(route))) {
      if (isLoggedRecently) {
        setIsAuthenticated(true);
        dispatch(setLoggedRecently(false));
      } else {
        if (status === 'success') {
          setIsAuthenticated(true);
        } else if (status === 'error') {
          pathname === '/' ? router.push('/welcome') : router.push('login');
        }
      }
    } else {
      setIsAuthenticated(true);
    }
  }, [pathname, router, status, dispatch, isLoggedRecently]);

  if (isAuthenticated == false) {
    return (
      <div className="text-light1 font-bold text-3xl bg-dark1 h-screen w-full max-w-screen-sm flex items-center justify-center">
        {isClient ? t('system.loading') : 'Loading...'}
      </div>
    );
  } else {
    return <>{children}</>;
  }
}
