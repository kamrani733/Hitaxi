/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import { getItem } from '@/app/core/utils/storage.service';
import { useHeartBeats } from '@/app/core/services/hooks/profile/useHeartBeats';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { INTERVALS } from '@/app/config/config';

export default function HeartBeatScript() {
  const { mutate: postBeat } = useHeartBeats();
  const [isMounted, setIsMounted] = useState(false);

  const pathname = usePathname();

  const excludedRoutes = ['login', 'signup', 'splash', 'welcome', 'carousel', 'swagger'];

  useEffect(() => {
    setIsMounted(true);

    return () => {
      setIsMounted(false);
    };
  }, []);

  useEffect(() => {
    const isExcludedRoute = excludedRoutes.some((route) => pathname?.includes(route));
    if (!isExcludedRoute && isMounted && getItem('token')) {
      const HeartBeat = () => {
        postBeat();
      };

      HeartBeat();

      const intervalId = setInterval(() => {
        if (isMounted) {
          HeartBeat();
        }
      }, INTERVALS.HEART_BEAT);

      return () => clearInterval(intervalId);
    }
  }, [isMounted, pathname]);

  return null;
}
