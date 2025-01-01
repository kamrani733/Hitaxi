'use client';

import { registerServiceWorker } from '@/app/core/utils/registerServiceWorker';
import { requestNotificationPermission } from '@/app/core/utils/requestNotificationPermission';
import { getItem } from '@/app/core/utils/storage.service';
import { subscribeToPush } from '@/app/core/utils/subscribeToPush';
import { useEffect } from 'react';

export default function ServiceWorkerScript() {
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
