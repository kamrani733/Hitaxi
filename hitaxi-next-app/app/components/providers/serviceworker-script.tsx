'use client';

import { registerServiceWorker } from '@/app/core/utils/registerServiceWorker';
import { requestNotificationPermission } from '@/app/core/utils/requestNotificationPermission';
import { getItem } from '@/app/core/utils/storage.service';
import { subscribeToPush } from '@/app/core/utils/subscribeToPush';
import { useEditProfile } from '@/app/hooks/useEditProfile';
import { useGetUser } from '@/app/hooks/useUser';
import { useEffect } from 'react';

export default function ServiceWorkerScript() {
  const { User } = useGetUser();
  const { mutate } = useEditProfile();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      registerServiceWorker();
      if (getItem('token')) {
        requestNotificationPermission().then((response) => {
          if (response === 'granted') {
            subscribeToPush();
          }
        });
      }
    }
  }, []);

  return null;
}
