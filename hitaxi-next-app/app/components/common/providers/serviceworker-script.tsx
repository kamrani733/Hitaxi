'use client';

import { registerServiceWorker } from '@/app/core/utils/registerServiceWorker';
import { requestNotificationPermission } from '@/app/core/utils/requestNotificationPermission';
import { subscribeToPush } from '@/app/core/utils/subscribeToPush';
import { useEffect } from 'react';

export default function ServiceWorkerScript() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      registerServiceWorker();
      requestNotificationPermission().then(() => {
        subscribeToPush();
      });
    }
  }, []);
  return null;
}
